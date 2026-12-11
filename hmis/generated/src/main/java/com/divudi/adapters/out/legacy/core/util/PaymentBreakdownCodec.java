package com.divudi.adapters.out.legacy.core.util;

import com.divudi.domain.core.data.dto.PrintBillData;
import com.divudi.domain.core.data.dto.PrintBillData.PaymentLine;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

public class PaymentBreakdownCodec {

    private PaymentBreakdownCodec() {
    }

    private static final Logger LOGGER = Logger.getLogger(PaymentBreakdownCodec.class.getName());

    private static final ObjectMapper MAPPER = new ObjectMapper()
            .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);

    public static String serialize(List<PrintBillData.PaymentLine> lines) {
        if (lines == null || lines.isEmpty()) {
            return null;
        }
        try {
            return MAPPER.writeValueAsString(lines);
        } catch (Exception e) {
            // Never fail a settle over a print-only field: the bill and the stock
            // movement matter, the receipt itemisation does not.
            LOGGER.log(Level.WARNING, "Could not serialise payment breakdown; bill will be stored without it", e);
            return null;
        }
    }

    public static List<PrintBillData.PaymentLine> deserialize(String json) {
        if (json == null || json.trim().isEmpty()) {
            return new ArrayList<>();
        }
        try {
            List<PrintBillData.PaymentLine> lines
                    = MAPPER.readValue(json, new TypeReference<List<PrintBillData.PaymentLine>>() {
                    });
            return lines == null ? new ArrayList<>() : lines;
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Could not restore payment breakdown; bill will print without it", e);
            return new ArrayList<>();
        }
    }
}
