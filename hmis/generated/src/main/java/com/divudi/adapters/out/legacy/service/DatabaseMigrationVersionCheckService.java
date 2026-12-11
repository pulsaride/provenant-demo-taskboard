package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class DatabaseMigrationVersionCheckService {

    private static final Logger LOGGER = Logger.getLogger(DatabaseMigrationVersionCheckService.class.getName());

    private static final String WIKI_DDL_URL = "https://github.com/hmislk/hmis/wiki/Database-Schema-DDL-Generation-Guide";

    private static final Pattern WIKI_DDL_VERSION_PATTERN = Pattern.compile("Last Update\\s*-\\s*(\\d{4}\\.\\d{2}\\.\\d{2}\\s+\\d{2}[.:]\\d{2})");

    private static final Pattern VERSION_SHAPE_PATTERN = Pattern.compile("^\\d{4}\\.\\d{2}\\.\\d{2}\\s+\\d{2}[.:]\\d{2}$");

    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public String fetchWikiDdlVersion() {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(WIKI_DDL_URL);
            conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            conn.setConnectTimeout(5000);
            conn.setReadTimeout(10000);
            conn.setRequestProperty("User-Agent", "HMIS-Schema-Checker/1.0");
            int status = conn.getResponseCode();
            if (status == 200) {
                try (BufferedReader reader = new BufferedReader(
                        new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {
                    String line;
                    while ((line = reader.readLine()) != null) {
                        Matcher m = WIKI_DDL_VERSION_PATTERN.matcher(line);
                        if (m.find()) {
                            return m.group(1).trim();
                        }
                    }
                }
            }
        } catch (Exception e) {
            // Network or parse failure — return null so caller falls back to legacy check
        } finally {
            if (conn != null) {
                conn.disconnect();
            }
        }
        return null;
    }

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public void checkAndUpdateMigrationStatus(DatabaseMigrationService migrationService) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkAndUpdateMigrationStatus — see lower::lir's module docs");
    }

    public boolean isStoredVersionOlderThanWiki(String stored, String wiki) {
        if (wiki == null || stored == null) {
            return true;
        }
        if (!VERSION_SHAPE_PATTERN.matcher(stored).matches() || !VERSION_SHAPE_PATTERN.matcher(wiki).matches()) {
            return true;
        }
        String normalizedStored = stored.replace(':', '.');
        String normalizedWiki = wiki.replace(':', '.');
        return normalizedStored.compareTo(normalizedWiki) < 0;
    }
}
