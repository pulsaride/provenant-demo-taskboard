package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Component;

import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.divudi.adapters.out.legacy.core.util.TwoFactorSecretCipher;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Component
public class TwoFactorSecretMigration {

    private static final Logger LOGGER = Logger.getLogger(TwoFactorSecretMigration.class.getName());

    @Autowired
    @Lazy
    private WebUserFacade webUserFacade;

    // TODO(param_annotation: ignored: Observes, cdi_not_mapped)
    // TODO(param_annotation: ignored: Initialized, cdi_not_mapped)
    public void onStartup(Object ignored) {
        try {
            reencryptLegacySecrets();
        } catch (Throwable t) {
            // Never block deployment. A row left in the old format is read as unreadable once a key is set:
            // it is retried at the next restart, or the user needs an admin Reset
            LOGGER.log(Level.WARNING, "Two-factor secret re-encryption skipped", t);
        }
    }

    public int reencryptLegacySecrets() {
        if (!TwoFactorSecretCipher.isKeyConfigured()) {
            return 0;
        }
        String jpql = "select u from WebUser u"
                + " where u.twoFactorSecret is not null"
                + " and u.twoFactorSecret not like :prefix";
        Map<String, Object> m = new HashMap<>();
        m.put("prefix", "gcm2:%");
        List<WebUser> users = webUserFacade.findByJpql(jpql, m);
        int done = 0;
        for (WebUser u : users) {
            try {
            String plain = TwoFactorSecretCipher.isAnyGcmFormat(u.getTwoFactorSecret())
                    ? TwoFactorSecretCipher.decrypt(u.getTwoFactorSecret(), u.getId())
                    : SecurityController.decryptLegacy(u.getTwoFactorSecret());
            if (plain == null) {
                continue;
            }
            String stored = TwoFactorSecretCipher.encrypt(plain, u.getId());
            if (stored == null) {
                continue;
            }
            // Only the secret, and only if it still holds the value read above: a reset or change made
            // meanwhile (e.g. by another server) is kept, and no other column is written
            String update = "update WebUser u set u.twoFactorSecret=:newSecret"
                    + " where u.id=:id and u.twoFactorSecret=:oldSecret";
            Map<String, Object> p = new HashMap<>();
            p.put("newSecret", stored);
            p.put("id", u.getId());
            p.put("oldSecret", u.getTwoFactorSecret());
            done += webUserFacade.updateByJpql(update, p);
            } catch (RuntimeException e) {
                // One failing row must not stop the rows after it
                LOGGER.log(Level.WARNING, "Two-factor secret of user {0} was not re-encrypted", u.getId());
            }
        }
        if (done > 0) {
            LOGGER.log(Level.INFO, "Re-encrypted {0} two-factor secret(s) under the server key", done);
        }
        return done;
    }
}
