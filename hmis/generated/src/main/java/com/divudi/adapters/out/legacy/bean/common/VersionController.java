package com.divudi.adapters.out.legacy.bean.common;

import com.divudi.adapters.out.legacy.service.ApplicationStartupTimeService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Properties;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
public class VersionController {

    public VersionController() {
        readFirstLine();
        loadGitInfo();
    }

    @Inject
    private ApplicationStartupTimeService startupTimeService;

    private String systemVersion;

    private String gitCommitIdAbbrev;

    private String gitBranch;

    private String gitBuildTime;

    public String navigateToAboutSoftware() {
        return "/about_software?faces-redirect=true";
    }

    public void readFirstLine() {
        try {
            InputStream inputStream = getClass().getClassLoader().getResourceAsStream("VERSION.txt");
            if (inputStream != null) {
                try (BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8))) {
                    String firstLine = reader.readLine();
                    if (firstLine != null && !firstLine.isEmpty()) {
                        systemVersion = firstLine.trim();
                    } else {
                        systemVersion = null;
                    }
                }
            } else {
                systemVersion = null;
            }
        } catch (Exception e) {
            e.printStackTrace();
            systemVersion = null;
        }
    }

    private void loadGitInfo() {
        try (InputStream is = getClass().getClassLoader().getResourceAsStream("git.properties")) {
            if (is != null) {
                Properties props = new Properties();
                props.load(is);
                gitCommitIdAbbrev = props.getProperty("git.commit.id.abbrev", null);
                gitBranch = props.getProperty("git.branch", null);
                String bt = props.getProperty("git.build.time", null);
                gitBuildTime = convertUtcToServerTimeZone(bt);
            } else {
                gitCommitIdAbbrev = null;
                gitBranch = null;
                gitBuildTime = null;
            }
        } catch (Exception e) {
            e.printStackTrace();
            gitCommitIdAbbrev = null;
            gitBranch = null;
            gitBuildTime = null;
        }
    }

    private String convertUtcToServerTimeZone(String utcTimestamp) {
        if (utcTimestamp == null || utcTimestamp.isEmpty()) {
            return null;
        }

        try {
            // Parse the UTC timestamp (format: "yyyy-MM-dd HH:mm:ss UTC")
            DateTimeFormatter inputFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss 'UTC'");
            LocalDateTime localDateTime = LocalDateTime.parse(utcTimestamp, inputFormatter);

            // Convert to ZonedDateTime in UTC
            ZonedDateTime utcTime = ZonedDateTime.of(localDateTime, ZoneId.of("UTC"));

            // Convert to server's default time zone
            ZonedDateTime serverTime = utcTime.withZoneSameInstant(ZoneId.systemDefault());

            // Format the output with time zone abbreviation
            DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss z");
            return serverTime.format(outputFormatter);
        } catch (Exception e) {
            // If parsing fails, return the original timestamp
            e.printStackTrace();
            return utcTimestamp;
        }
    }

    public String getSystemVersion() {
        readFirstLine();
        return systemVersion;
    }

    public String getGitCommitIdAbbrev() {
        return gitCommitIdAbbrev;
    }

    public String getGitBranch() {
        return gitBranch;
    }

    public String getGitBuildTime() {
        return gitBuildTime;
    }

    public String getGitBuildTimeElapsed() {
        if (gitBuildTime == null || gitBuildTime.isEmpty()) {
            return null;
        }

        try {
            // Parse the formatted build time back to ZonedDateTime
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss z");
            ZonedDateTime buildTime = ZonedDateTime.parse(gitBuildTime, formatter);
            ZonedDateTime now = ZonedDateTime.now(buildTime.getZone());

            Duration duration = Duration.between(buildTime, now);
            long totalMinutes = duration.toMinutes();
            long totalHours = duration.toHours();
            long totalDays = duration.toDays();

            if (totalMinutes < 1) {
                return "just now";
            } else if (totalMinutes < 60) {
                return totalMinutes == 1 ? "1 minute ago" : totalMinutes + " minutes ago";
            } else if (totalHours < 24) {
                return totalHours == 1 ? "1 hour ago" : totalHours + " hours ago";
            } else if (totalDays < 30) {
                return totalDays == 1 ? "1 day ago" : totalDays + " days ago";
            } else if (totalDays < 365) {
                long months = totalDays / 30;
                return months == 1 ? "1 month ago" : months + " months ago";
            } else {
                long years = totalDays / 365;
                return years == 1 ? "1 year ago" : years + " years ago";
            }
        } catch (Exception e) {
            // If parsing fails, return null
            e.printStackTrace();
            return null;
        }
    }

    public String getApplicationStartupTime() {
        if ((startupTimeService == null) || (startupTimeService.getStartupTime() == null)) {
            return null;
        }
        ZonedDateTime startupTime = startupTimeService.getStartupTime();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss z");
        return startupTime.format(formatter);
    }

    public String getApplicationStartupTimeElapsed() {
        if (startupTimeService == null || startupTimeService.getStartupTime() == null) {
            return null;
        }

        try {
            ZonedDateTime startupTime = startupTimeService.getStartupTime();
            ZonedDateTime now = ZonedDateTime.now(startupTime.getZone());
            Duration duration = Duration.between(startupTime, now);
            long totalMinutes = duration.toMinutes();
            long totalHours = duration.toHours();
            long totalDays = duration.toDays();

            if (totalMinutes < 1) {
                return "just now";
            } else if (totalMinutes < 60) {
                return totalMinutes == 1 ? "1 minute ago" : totalMinutes + " minutes ago";
            } else if (totalHours < 24) {
                return totalHours == 1 ? "1 hour ago" : totalHours + " hours ago";
            } else if (totalDays < 30) {
                return totalDays == 1 ? "1 day ago" : totalDays + " days ago";
            } else if (totalDays < 365) {
                long months = totalDays / 30;
                return months == 1 ? "1 month ago" : months + " months ago";
            } else {
                long years = totalDays / 365;
                return years == 1 ? "1 year ago" : years + " years ago";
            }
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
}
