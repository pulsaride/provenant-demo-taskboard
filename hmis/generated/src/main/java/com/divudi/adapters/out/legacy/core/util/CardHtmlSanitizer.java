package com.divudi.adapters.out.legacy.core.util;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.safety.Safelist;

public final class CardHtmlSanitizer {

    private CardHtmlSanitizer() {
    }

    private static final String BASE_URI = "http://localhost/";

    private static Safelist safelist() {
        return Safelist.relaxed().addTags("s", "hr", "font", "center").addAttributes(":all", "style", "class", "align").addAttributes("font", "color", "size", "face").addAttributes("table", "border", "cellpadding", "cellspacing", "bgcolor", "height").addAttributes("tr", "bgcolor", "valign", "height").addAttributes("td", "bgcolor", "valign", "height").addAttributes("th", "bgcolor", "valign", "height").addProtocols("img", "src", "data").preserveRelativeLinks(true);
    }

    public static String sanitize(String html) {
        if (html == null) {
            return null;
        }
        return Jsoup.clean(html, BASE_URI, safelist(), new Document.OutputSettings().prettyPrint(false));
    }

    public static String sanitizeForStorage(String html) {
        String clean = sanitize(html);
        if (clean == null || clean.isEmpty() || clean.indexOf('<') >= 0) {
            return clean;
        }
        return "<p>" + clean + "</p>";
    }

    public static String decodeLegacy(String html) {
        if (html == null || html.indexOf('<') >= 0) {
            return html;
        }
        return html.replace("&lt;", "<")
                .replace("&gt;", ">")
                .replace("&quot;", "\"")
                .replace("&#39;", "'")
                .replace("&amp;", "&");
    }

    public static String sanitizeExistingForStorage(String html) {
        return sanitizeForStorage(decodeLegacy(html));
    }
}
