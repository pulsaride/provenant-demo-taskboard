package com.divudi.adapters.out.legacy;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;
import java.util.regex.Pattern;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The conversion of a date-only calendar on a java.util.Date: ISO day text on
 * the wire, the legacy's own parse and format in the JVM default time zone.
 * The default zone is read at each call, as the legacy component does.
 */
public final class LegacyCalendarDates {

    private static final String PATTERN = "yyyy-MM-dd";
    private static final Pattern ISO_DAY = Pattern.compile("\\d{4}-\\d{2}-\\d{2}");

    private LegacyCalendarDates() {
    }

    /** The day of a stored value as ISO text; null stays null. */
    public static String format(Date value) {
        if (value == null) {
            return null;
        }
        SimpleDateFormat format = new SimpleDateFormat(PATTERN, Locale.ROOT);
        format.setTimeZone(TimeZone.getDefault());
        return format.format(value);
    }

    /** The value of ISO day text; blank or null is null, anything else that does not parse answers 400. */
    public static Date parse(String text) {
        if (text == null || text.isBlank()) {
            return null;
        }
        if (!ISO_DAY.matcher(text).matches()) {
            throw invalid();
        }
        SimpleDateFormat format = new SimpleDateFormat(PATTERN, Locale.ROOT);
        format.setLenient(false);
        format.setTimeZone(TimeZone.getDefault());
        try {
            return format.parse(text);
        } catch (ParseException e) {
            throw invalid();
        }
    }

    private static ResponseStatusException invalid() {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, "invalid date, expected yyyy-MM-dd");
    }

    /**
     * The value of a date shown as text in a pattern read at the request: a
     * blank text is null; a text that does not parse, or a null pattern,
     * answers 400.
     */
    public static Date parsePattern(String text, String pattern) {
        if (text == null || text.isBlank()) {
            return null;
        }
        if (pattern == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "the pattern of the date is not set");
        }
        SimpleDateFormat format = new SimpleDateFormat(pattern, Locale.getDefault());
        format.setLenient(false);
        format.setTimeZone(TimeZone.getDefault());
        try {
            return format.parse(text.trim());
        } catch (ParseException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "invalid date, expected " + pattern);
        }
    }

    /**
     * The bounds of a date control, by day in the JVM default zone: a value
     * before the minimum or after the maximum answers 422; a null bound is
     * skipped, as a null value is.
     */
    public static void checkRange(Date value, Date min, Date max) {
        if (value == null) {
            return;
        }
        ZoneId zone = ZoneId.systemDefault();
        LocalDate day = day(value, zone);
        if ((min != null && day.isBefore(day(min, zone))) || (max != null && day.isAfter(day(max, zone)))) {
            throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY, "date out of range");
        }
    }

    private static LocalDate day(Date value, ZoneId zone) {
        return Instant.ofEpochMilli(value.getTime()).atZone(zone).toLocalDate();
    }
}
