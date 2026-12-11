package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.inject.Named;
import java.io.Serializable;
import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.jasypt.util.password.BasicPasswordEncryptor;
import org.jasypt.util.text.BasicTextEncryptor;
import com.divudi.bean.common.SessionController;

@Named
@SessionScope
// TODO(initializer_block_not_emitted: com.divudi.bean.common.SecurityController)
public class SecurityController implements Serializable {

    public SecurityController() {
    }

    private static final SecureRandom random = new SecureRandom();

    private static final String upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    private static final String lower = upper.toLowerCase();

    private static final String digits = "0123456789";

    private static final String alphanum = upper + lower + digits;

    private static Map<Character, String> digitMap = new HashMap<>();

    private static Map<String, Character> reverseDigitMap = new HashMap<>();

    private static final long serialVersionUID = 1L;

    private String password;

    private String hashedPassword;

    private boolean matching;

    public static final String LINK_REPORT = "report";

    public static final String LINK_BILL = "bill";

    public static final String LINK_SESSION = "session";

    public static final String LINK_PURCHASE_ORDER = "po";

    private static String insertRandomChars(String text) {
        StringBuilder result = new StringBuilder();
        for (char c : text.toCharArray()) {
            result.append(c); // Original character
            // Append a random alphanumeric character
            result.append(alphanum.charAt(random.nextInt(alphanum.length())));
        }
        return result.toString();
    }

    private static String removeRandomChars(String text) {
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < text.length(); i += 2) {
            result.append(text.charAt(i));
        }
        return result.toString();
    }

    public String encryptAlphanumeric(String text, String key) {
        if (text == null || key == null || key.isEmpty()) {
            throw new IllegalArgumentException("Text and key cannot be null or empty");
        }
        StringBuilder result = new StringBuilder();

        for (int i = 0, j = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            if (Character.isDigit(c)) {
                // Encrypt digits using the mapping
                result.append(digitMap.get(c));
            } else if (alphanum.indexOf(c) != -1) {
                // Encrypt letters by shifting them according to the key
                int base = Character.isUpperCase(c) ? 'A' : 'a';
                int keyIndex = alphanum.indexOf(key.charAt(j % key.length()));
                keyIndex = keyIndex < 26 ? keyIndex : keyIndex % 26;
                c = (char) ((c - base + keyIndex) % 26 + base);
                result.append(c);
                j++;
            } else {
                result.append(c);
            }
        }
        return insertRandomChars(result.toString());
    }

    public String decryptAlphanumeric(String text, String key) {
        if (text == null || key == null || key.isEmpty()) {
            throw new IllegalArgumentException("Text and key cannot be null or empty");
        }
        text = removeRandomChars(text);
        StringBuilder result = new StringBuilder();

        for (int i = 0, j = 0; i < text.length(); i++) {
            // Decrypt two characters at a time for digits
            String potentialDigit = text.substring(i, Math.min(i + 2, text.length()));
            if (reverseDigitMap.containsKey(potentialDigit)) {
                // Decrypt digits using the reverse mapping
                result.append(reverseDigitMap.get(potentialDigit));
                i++; // Skip the next character, as it's part of the digit mapping
            } else {
                char c = text.charAt(i);
                if (alphanum.indexOf(c) != -1) {
                    // Decrypt letters by reversing the shifting according to the key
                    int base = Character.isUpperCase(c) ? 'A' : 'a';
                    int keyIndex = alphanum.indexOf(key.charAt(j % key.length()));
                    keyIndex = keyIndex < 26 ? keyIndex : keyIndex % 26;
                    c = (char) ((c - base - keyIndex + 26) % 26 + base);
                    result.append(c);
                    j++;
                } else {
                    result.append(c);
                }
            }
        }

        return result.toString();
    }

    public String encrypt(String word) {
        BasicTextEncryptor en = new BasicTextEncryptor();
        en.setPassword("health");
        try {
            return en.encrypt(word);
        } catch (Exception ex) {
            return null;
        }
    }

    public void testPassword() {
        matching = matchPassword(password, hashedPassword);
    }

    public String hashAndCheck(String word) {
        try {
            BasicPasswordEncryptor en = new BasicPasswordEncryptor();
            String encryptedPassword = en.encryptPassword(word);
            // This check will always return true for a successfully hashed password
            boolean match = en.checkPassword(word, encryptedPassword);
            if (match) {
                return encryptedPassword;
            } else {
                return null; // This branch will likely never be executed
            }
        } catch (Exception e) {
            return null;
        }
    }

    public static boolean matchPassword(String planePassword, String encryptedPassword) {
        BasicPasswordEncryptor en = new BasicPasswordEncryptor();
        return en.checkPassword(planePassword, encryptedPassword);
    }

    public String generateRandomKey(int length) {
        if (length <= 0) {
            throw new IllegalArgumentException("Length must be a positive number");
        }
        StringBuilder sb = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            sb.append(alphanum.charAt(random.nextInt(alphanum.length())));
        }
        return sb.toString();
    }

    public String decrypt(String word) {
        return decryptLegacy(word);
    }

    public static String decryptLegacy(String word) {
        BasicTextEncryptor en = new BasicTextEncryptor();
        en.setPassword("health");
        try {
            return en.decrypt(word);
        } catch (Exception ex) {
            return null;
        }
    }

    public String createBillToken(String purpose, long id, Date expiry, String hmacKey) {
        if ((((purpose == null) || purpose.isEmpty()) || (hmacKey == null)) || hmacKey.trim().isEmpty()) {
            return null;
        }
        String payload = (id + ".") + expiry.getTime();
        String signature = computeHmacSha256((purpose + ":") + payload, hmacKey);
        if (signature == null) {
            return null;
        }
        return (("hmac." + payload) + ".") + signature;
    }

    public long[] decodeBillToken(String purpose, String token, String hmacKey) {
        if (purpose == null || purpose.isEmpty() || token == null || hmacKey == null || hmacKey.trim().isEmpty()) {
            return null;
        }
        if (!token.startsWith("hmac.")) {
            return null;
        }
        String[] parts = token.substring(5).split("\\.", 3);
        if (parts.length != 3) {
            return null;
        }
        try {
            long id = Long.parseLong(parts[0]);
            long expiryEpoch = Long.parseLong(parts[1]);
            String expectedSig = computeHmacSha256(purpose + ":" + parts[0] + "." + parts[1], hmacKey);
            if (expectedSig == null) {
                return null;
            }
            // Use constant-time comparison to prevent timing side-channel attacks
            byte[] expectedBytes = Base64.getUrlDecoder().decode(expectedSig);
            byte[] providedBytes = Base64.getUrlDecoder().decode(parts[2]);
            if (!MessageDigest.isEqual(expectedBytes, providedBytes)) {
                return null;
            }
            return new long[]{id, expiryEpoch};
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    public String createLinkToken(String purpose, long id, Date expiry, SessionController sessionController) {
        String token = createBillToken(purpose, id, expiry, obtainHmacSigningKey(sessionController));
        if (token == null) {
            return null;
        }
        try {
            return URLEncoder.encode(token, "UTF-8");
        } catch (UnsupportedEncodingException ex) {
            return token;
        }
    }

    public Long decodeLinkId(String purpose, String token, SessionController sessionController) {
        String key = sessionController.getApplicationPreference().getEncrptionKey();
        long[] decoded = decodeBillToken(purpose, token, key);
        if (decoded == null || new Date().getTime() > decoded[1]) {
            return null;
        }
        return decoded[0];
    }

    public String obtainHmacSigningKey(SessionController sessionController) {
        String key = sessionController.getApplicationPreference().getEncrptionKey();
        if (key == null || key.trim().isEmpty()) {
            key = generateRandomKey(32);
            sessionController.getApplicationPreference().setEncrptionKey(key);
            sessionController.savePreferences(sessionController.getApplicationPreference());
        }
        return key;
    }

    private String computeHmacSha256(String data, String key) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKey = new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
            mac.init(secretKey);
            byte[] rawHmac = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(rawHmac);
        } catch (NoSuchAlgorithmException | InvalidKeyException e) {
            return null;
        }
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getHashedPassword() {
        return hashedPassword;
    }

    public void setHashedPassword(String hashedPassword) {
        this.hashedPassword = hashedPassword;
    }

    public boolean isMatching() {
        return matching;
    }

    public void setMatching(boolean matching) {
        this.matching = matching;
    }
}
