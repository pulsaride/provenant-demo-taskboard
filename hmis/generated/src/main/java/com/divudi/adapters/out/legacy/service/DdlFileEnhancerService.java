package com.divudi.adapters.out.legacy.service;

import org.springframework.beans.factory.SmartInitializingSingleton;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardOpenOption;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

@Component
@Profile("!legacydb")
public class DdlFileEnhancerService implements SmartInitializingSingleton {

    private static final Logger LOGGER = Logger.getLogger(DdlFileEnhancerService.class.getName());

    private static final String DDL_FILE_NAME = "createDDL.jdbc";

    private static final String APPLICATION_LOCATION = "/home/buddhika/bin";

    public void enhanceDdlFile() {
        Path ddlFilePath = Paths.get(APPLICATION_LOCATION, DDL_FILE_NAME);
        if (!Files.exists(ddlFilePath)) {
            return;
        }

        try {
            String content = new String(Files.readAllBytes(ddlFilePath), StandardCharsets.UTF_8);

            if (content.toUpperCase().contains("ADD COLUMN")) {
                LOGGER.info("DdlFileEnhancer: ALTER TABLE ADD COLUMN already present, skipping.");
                return;
            }

            StringBuilder alterStatements = new StringBuilder();
            alterStatements.append("\n");

            String[] lines = content.split("\\n");
            for (String line : lines) {
                line = line.trim();
                if (line.toUpperCase().startsWith("CREATE TABLE")) {
                    appendAlterStatementsForCreateTable(line, alterStatements);
                }
            }

            if (alterStatements.length() > 1) {
                Files.write(ddlFilePath, alterStatements.toString().getBytes(StandardCharsets.UTF_8),
                        StandardOpenOption.APPEND);
                LOGGER.info("DdlFileEnhancer: Appended ALTER TABLE ADD COLUMN statements to " + ddlFilePath);
            }
        } catch (IOException e) {
            LOGGER.log(Level.WARNING, "DdlFileEnhancer: Failed to enhance DDL file at " + ddlFilePath, e);
        }
    }

    private void appendAlterStatementsForCreateTable(String createTableSql, StringBuilder result) {
        String tableName = extractTableName(createTableSql);
        if (tableName == null) {
            return;
        }

        List<String> columns = extractColumnDefinitions(createTableSql);
        for (String colDef : columns) {
            int firstSpace = colDef.indexOf(' ');
            if (firstSpace == -1) {
                continue;
            }
            String columnName = colDef.substring(0, firstSpace).trim();
            String columnType = colDef.substring(firstSpace).trim();

            result.append("ALTER TABLE ")
                    .append(tableName)
                    .append(" ADD COLUMN ")
                    .append(columnName)
                    .append(" ")
                    .append(columnType)
                    .append("\n");
        }
    }

    private String extractTableName(String sql) {
        String upper = sql.toUpperCase();
        int ctIdx = upper.indexOf("CREATE TABLE");
        if (ctIdx == -1) {
            return null;
        }
        int start = ctIdx + "CREATE TABLE".length();
        while (start < sql.length() && Character.isWhitespace(sql.charAt(start))) {
            start++;
        }
        int end = sql.indexOf('(', start);
        if (end == -1) {
            return null;
        }
        return sql.substring(start, end).trim().replaceAll("[`\"']", "");
    }

    private List<String> extractColumnDefinitions(String sql) {
        List<String> columns = new ArrayList<>();
        int start = sql.indexOf('(');
        int end = sql.lastIndexOf(')');
        if (start == -1 || end == -1 || end <= start) {
            return columns;
        }
        String body = sql.substring(start + 1, end);

        StringBuilder current = new StringBuilder();
        int parens = 0;
        for (char c : body.toCharArray()) {
            if (c == '(') {
                parens++;
            } else if (c == ')') {
                parens--;
            }
            if (c == ',' && parens == 0) {
                String def = current.toString().trim();
                if (!def.isEmpty() && !isConstraint(def)) {
                    columns.add(def);
                }
                current.setLength(0);
            } else {
                current.append(c);
            }
        }
        if (current.length() > 0) {
            String def = current.toString().trim();
            if (!def.isEmpty() && !isConstraint(def)) {
                columns.add(def);
            }
        }
        return columns;
    }

    private boolean isConstraint(String def) {
        String upper = def.toUpperCase();
        return (((upper.startsWith("PRIMARY KEY") || upper.startsWith("FOREIGN KEY")) || upper.startsWith("CONSTRAINT")) || upper.startsWith("UNIQUE")) || upper.startsWith("CHECK");
    }

    private TransactionTemplate transactionTemplate;

    @Autowired
    void setTransactionTemplate(TransactionTemplate transactionTemplate) {
        this.transactionTemplate = transactionTemplate;
    }

    @Override
    public void afterSingletonsInstantiated() {
        transactionTemplate.executeWithoutResult(status -> enhanceDdlFile());
    }
}
