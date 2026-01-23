from playwright.sync_api import sync_playwright, expect

def verify_social_links(page):
    page.set_viewport_size({"width": 1280, "height": 800})
    page.goto("http://localhost:8000")

    # Wait for initial load
    page.wait_for_timeout(1000)

    # Click 'Contact' in side-nav
    page.locator(".side-nav li").filter(has_text="Contact").click()

    # Wait for transition (approx 800ms + buffer)
    page.wait_for_timeout(3000)

    # Locate the contact card
    contact_card = page.locator(".contact-card")
    expect(contact_card).to_be_visible()

    # Verify Email link
    email_link = contact_card.locator("a[href^='mailto:']")
    expect(email_link).to_have_attribute("aria-label", "Send email to Roushan")
    expect(email_link).to_have_attribute("title", "Send email")

    # Verify LinkedIn link
    linkedin_link = contact_card.locator("a[href*='linkedin.com']")
    expect(linkedin_link).to_have_attribute("href", "https://www.linkedin.com/in/ron2112")
    expect(linkedin_link).to_have_attribute("aria-label", "Visit LinkedIn profile")
    expect(linkedin_link).to_have_attribute("title", "LinkedIn")
    expect(linkedin_link).to_have_attribute("target", "_blank")
    expect(linkedin_link).to_have_attribute("rel", "noopener noreferrer")

    # Verify Instagram link
    insta_link = contact_card.locator("a[href*='instagram.com']")
    expect(insta_link).to_have_attribute("aria-label", "Visit Instagram profile")
    expect(insta_link).to_have_attribute("title", "Instagram")
    expect(insta_link).to_have_attribute("target", "_blank")
    expect(insta_link).to_have_attribute("rel", "noopener noreferrer")

    # Screenshot
    page.screenshot(path="verification/full_page.png")
    contact_card.screenshot(path="verification/contact_card.png")
    print("Verification successful!")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify_social_links(page)
        finally:
            browser.close()
