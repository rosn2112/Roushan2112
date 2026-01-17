from playwright.sync_api import sync_playwright
import time

def verify_contact(page):
    page.goto("http://localhost:8080")

    # Wait for body
    page.wait_for_selector("body")

    # Check if outer-nav is visible
    if page.is_visible(".outer-nav"):
        print("outer-nav is visible")
    else:
        print("outer-nav is NOT visible")
        # Print visibility of parent
        print(f"perspective visible? {page.is_visible('.perspective')}")

    # Try to click 'Contact' in .outer-nav anyway (force=True)
    print("Clicking Contact...")
    try:
        page.locator(".outer-nav li").filter(has_text="Contact").click(force=True)
    except Exception as e:
        print(f"Click failed: {e}")
        # Try side-nav?
        print("Trying side-nav...")
        page.locator(".side-nav li").filter(has_text="Contact").click(force=True)


    # Wait for transition (approx 800ms + buffer)
    time.sleep(2)

    # Locate the contact links
    links = page.locator(".contact-card a")
    count = links.count()
    print(f"Found {count} links in contact card.")

    for i in range(count):
        link = links.nth(i)
        href = link.get_attribute("href")
        aria = link.get_attribute("aria-label")
        title = link.get_attribute("title")
        target = link.get_attribute("target")
        rel = link.get_attribute("rel")

        print(f"Link {i}: href={href}, aria-label={aria}, title={title}, target={target}, rel={rel}")

    # Screenshot
    page.screenshot(path="verification/contact_section.png")
    print("Screenshot saved.")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify_contact(page)
        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()
