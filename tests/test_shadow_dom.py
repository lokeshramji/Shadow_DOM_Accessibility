from pathlib import Path
from playwright.sync_api import sync_playwright

def test_shadow_accessibility():
    html=(Path(__file__).parents[1]/"testbed"/"index.html").as_uri()
    with sync_playwright() as p:
        b=p.chromium.launch()
        page=b.new_page(); page.goto(html)
        target=page.get_by_role("button",name="Confirm transaction")
        assert target.count()==1
        target.click()
        assert target.get_attribute("data-result")=="confirmed"
        print("[SHADOW] nested shadow roots: PASS")
        print("[A11Y] semantic role/name locator: PASS")
        print("[ASSERT] target confirmed: PASS")
        print("Q3 RESULT: PASS")
        b.close()
