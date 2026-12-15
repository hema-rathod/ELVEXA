import ipaddress
import re
from urllib.parse import urlparse


SHORTENED_DOMAINS = {
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "is.gd",
    "cutt.ly",
    "shorturl.at",
    "rebrand.ly",
    "ow.ly"
}

SUSPICIOUS_KEYWORDS = {
    "login",
    "verify",
    "verification",
    "secure",
    "account",
    "update",
    "password",
    "banking",
    "wallet",
    "confirm",
    "signin",
    "authenticate",
    "urgent",
    "suspended"
}

SUSPICIOUS_EXTENSIONS = {
    ".exe",
    ".apk",
    ".bat",
    ".cmd",
    ".scr",
    ".msi",
    ".zip"
}


def analyze_url(url: str) -> dict:

    url = url.strip()

    if not url:
        raise ValueError("Please provide a URL.")

    if any(ord(char) < 32 for char in url):
        raise ValueError("URL contains invalid control characters.")

    if not re.match(r"^https?://", url, re.IGNORECASE):
        raise ValueError(
            "URL must begin with http:// or https://"
        )

    parsed = urlparse(url)

    if not parsed.hostname:
        raise ValueError("Invalid URL. A hostname is required.")

    if parsed.username or parsed.password:
        raise ValueError(
            "URLs containing embedded login credentials are not accepted."
        )

    hostname = parsed.hostname.lower().rstrip(".")

    if not hostname:
        raise ValueError("Invalid hostname.")

    score = 0
    issues = []
    recommendations = []

    def add_issue(points: int, message: str):
        nonlocal score

        score += points
        issues.append(message)

    # 1. HTTP connection
    if parsed.scheme.lower() == "http":
        add_issue(
            15,
            "The URL uses HTTP instead of encrypted HTTPS."
        )

    # 2. IP address instead of a domain
    try:
        ipaddress.ip_address(hostname)

        add_issue(
            25,
            "The website uses a direct IP address instead of a domain name."
        )

    except ValueError:
        pass

    # 3. URL shortening services
    if hostname in SHORTENED_DOMAINS:
        add_issue(
            20,
            "The URL uses a shortened link that hides its destination."
        )

    # 4. Suspicious words
    combined_text = (
        hostname
        + parsed.path
        + parsed.query
    ).lower()

    found_keywords = [
        keyword
        for keyword in SUSPICIOUS_KEYWORDS
        if keyword in combined_text
    ]

    if found_keywords:
        add_issue(
            min(25, len(found_keywords) * 5),
            "The URL contains potentially deceptive keywords: "
            + ", ".join(found_keywords)
        )

    # 5. Excessive subdomains
    if len(hostname.split(".")) > 4:
        add_issue(
            15,
            "The hostname contains an unusually large number of subdomains."
        )

    # 6. Punycode domain
    if "xn--" in hostname:
        add_issue(
            20,
            "The domain contains encoded international characters."
        )

    # 7. Unusually long URL
    if len(url) > 150:
        add_issue(
            10,
            "The URL is unusually long."
        )

    # 8. Multiple separators
    if url.count("@") > 0:
        add_issue(
            20,
            "The URL contains an unusual @ character."
        )

    # 9. Unusual port
    try:
        port = parsed.port

        if port is not None and port not in {80, 443}:
            add_issue(
                10,
                "The URL uses a non-standard network port."
            )

    except ValueError:
        raise ValueError("The URL contains an invalid port.")

    # 10. Executable or application download
    path_lower = parsed.path.lower()

    if any(
        path_lower.endswith(extension)
        for extension in SUSPICIOUS_EXTENSIONS
    ):
        add_issue(
            25,
            "The URL appears to point to a potentially risky downloadable file."
        )

    score = min(score, 100)

    if score >= 60:
        risk_level = "High"

    elif score >= 30:
        risk_level = "Medium"

    else:
        risk_level = "Low"

    if score == 0:
        recommendations.append(
            "No obvious warning signs were detected by this basic analysis."
        )

    if score > 0:
        recommendations.append(
            "Verify the website address before entering personal information."
        )

    if parsed.scheme.lower() == "http":
        recommendations.append(
            "Prefer the official HTTPS version of the website."
        )

    if hostname in SHORTENED_DOMAINS:
        recommendations.append(
            "Verify the final destination before opening the shortened link."
        )

    recommendations.append(
        "Never share passwords, OTPs, banking details or confidential information with an unverified website."
    )

    recommendations.append(
        "For suspicious links, use a trusted security service for additional verification."
    )

    return {
        "url": url,
        "risk_score": score,
        "risk_level": risk_level,
        "is_suspicious": score >= 30,
        "detected_issues": issues,
        "recommendations": recommendations,
        "analysis_type": "Local heuristic analysis"
    }