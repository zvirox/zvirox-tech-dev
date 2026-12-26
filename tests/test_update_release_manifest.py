import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from scripts.update_release_manifest import (
    detect_release_channel,
    extract_checksum,
    normalize_project,
    write_manifest_atomic,
)


class TestUpdateReleaseManifest(unittest.TestCase):
    def setUp(self):
        self.fixtures_dir = Path(__file__).parent / "fixtures" / "releases"
        with open(Path(__file__).parent.parent / "_data" / "download_products.json", "r", encoding="utf-8") as f:
            self.products = json.load(f)
        self.eep_product = next(p for p in self.products if p["id"] == "eep")
        self.ssp_product = next(p for p in self.products if p["id"] == "ssp")
        self.ytf_product = next(p for p in self.products if p["id"] == "ytf")
        self.msv_product = next(p for p in self.products if p["id"] == "msv")
        self.hhh_product = next(p for p in self.products if p["id"] == "hhh")

    def test_draft_exclusion(self):
        with open(self.fixtures_dir / "prerelease_and_draft.json", "r", encoding="utf-8") as f:
            releases = json.load(f)
        normalized = normalize_project(self.eep_product, releases)
        self.assertEqual(normalized["status"], "available")
        self.assertEqual(normalized["latest"]["tag_name"], "v0.1.1-alpha.1")
        history_tags = [h["tag_name"] for h in normalized["history"]]
        self.assertNotIn("v0.2.0-draft", history_tags)

    def test_stable_selection_over_prerelease(self):
        with open(self.fixtures_dir / "stable_with_assets.json", "r", encoding="utf-8") as f:
            releases = json.load(f)
        normalized = normalize_project(self.ytf_product, releases)
        self.assertEqual(normalized["status"], "available")
        self.assertEqual(normalized["latest"]["tag_name"], "v1.0.0")
        self.assertFalse(normalized["latest"]["prerelease"])

    def test_prerelease_selection_when_allowed(self):
        with open(self.fixtures_dir / "prerelease_and_draft.json", "r", encoding="utf-8") as f:
            releases = json.load(f)
        normalized = normalize_project(self.eep_product, releases)
        self.assertTrue(normalized["latest"]["prerelease"])
        self.assertEqual(normalized["latest"]["tag_name"], "v0.1.1-alpha.1")

    def test_prerelease_ignored_when_not_allowed(self):
        with open(self.fixtures_dir / "prerelease_and_draft.json", "r", encoding="utf-8") as f:
            releases = json.load(f)
        stable_only_product = dict(self.ssp_product, allow_prerelease=False)
        normalized = normalize_project(stable_only_product, releases)
        self.assertIsNone(normalized["latest"])
        self.assertEqual(normalized["status"], "planning")

    def test_empty_releases(self):
        with open(self.fixtures_dir / "empty_releases.json", "r", encoding="utf-8") as f:
            releases = json.load(f)
        normalized = normalize_project(self.ssp_product, releases)
        self.assertEqual(normalized["status"], "planning")
        self.assertIsNone(normalized["latest"])
        self.assertEqual(len(normalized["history"]), 0)

    def test_asset_pattern_matching(self):
        with open(self.fixtures_dir / "prerelease_and_draft.json", "r", encoding="utf-8") as f:
            releases = json.load(f)
        normalized = normalize_project(self.eep_product, releases)
        assets = normalized["latest"]["assets"]
        asset_ids = [a["rule_id"] for a in assets]
        self.assertIn("arch", asset_ids)
        self.assertIn("deb", asset_ids)
        self.assertIn("rpm", asset_ids)
        for a in assets:
            self.assertGreater(a["size"], 0)
            self.assertTrue(a["browser_download_url"].startswith("https://"))

    def test_release_channel_classification(self):
        self.assertEqual(detect_release_channel("v0.1.0-beta.1", True), "beta")
        self.assertEqual(detect_release_channel("v0.9.2-beta.5", True), "beta")
        self.assertEqual(detect_release_channel("v0.1.0-alpha.3", True), "alpha")
        self.assertEqual(detect_release_channel("v1.0.0-rc.1", True), "rc")
        self.assertEqual(detect_release_channel("v0.0.3", False), "stable")

    def test_products_catalog_structure(self):
        self.assertEqual(len(self.products), 9)
        linux_apps = [p for p in self.products if p["category"] == "linux"]
        android_apps = [p for p in self.products if p["category"] == "android"]
        climin_apps = [p for p in self.products if p["category"] == "climin-ai"]
        skill_apps = [p for p in self.products if p["category"] == "skill"]
        self.assertEqual(len(linux_apps), 6)
        self.assertEqual(len(android_apps), 1)
        self.assertEqual(len(climin_apps), 1)
        self.assertEqual(len(skill_apps), 1)
        for app in linux_apps:
            self.assertTrue(app["logo"])
            self.assertNotIn("checksum_patterns", app)
        self.assertEqual(android_apps[0]["logo"], "/assets/images/logos/your-tv-friend.png")
        self.assertEqual(climin_apps[0]["id"], "msv")
        self.assertEqual(climin_apps[0]["repo"], "climin-ai/mothership-vibe")
        self.assertEqual(climin_apps[0]["download_url"], "/downloads/msv/")
        self.assertEqual(skill_apps[0]["id"], "hhh")
        self.assertEqual(skill_apps[0]["repo"], "zvirox/hey-hi-hello")
        self.assertEqual(skill_apps[0]["asset_rules"], [])

    def test_hey_hi_hello_skill_release_tracking(self):
        sample_release = [
            {
                "tag_name": "v1.3.0",
                "name": "hey-hi-hello 1.3.0",
                "draft": False,
                "prerelease": False,
                "published_at": "2026-12-25T06:23:28Z",
                "html_url": "https://github.com/zvirox/hey-hi-hello/releases/tag/v1.3.0",
                "assets": [],
            }
        ]
        normalized = normalize_project(self.hhh_product, sample_release)
        self.assertEqual(normalized["status"], "available")
        self.assertEqual(normalized["latest"]["tag_name"], "v1.3.0")
        self.assertEqual(normalized["latest"]["release_channel"], "stable")
        self.assertEqual(normalized["latest"]["assets"], [])

    def test_mothership_vibe_asset_matching(self):
        sample_release = [
            {
                "tag_name": "v0.4.0",
                "name": "v0.4.0",
                "draft": False,
                "prerelease": False,
                "published_at": "2026-12-24T15:21:48Z",
                "html_url": "https://github.com/climin-ai/mothership-vibe/releases/tag/v0.4.0",
                "assets": [
                    {
                        "name": "mothership-vibe_0.4.0_amd64.deb",
                        "size": 32665404,
                        "browser_download_url": "https://github.com/climin-ai/mothership-vibe/releases/download/v0.4.0/mothership-vibe_0.4.0_amd64.deb",
                        "digest": "sha256:5b8ea9729b3aec5d64273a4171d5da646a1a13c7c68f0103bc732e3ca33d4525",
                    },
                    {
                        "name": "mothership-vibe-0.4.0-1.x86_64.rpm",
                        "size": 33238762,
                        "browser_download_url": "https://github.com/climin-ai/mothership-vibe/releases/download/v0.4.0/mothership-vibe-0.4.0-1.x86_64.rpm",
                        "digest": "sha256:46d7a8efe0053560dbaf97bb12a70b446b517f09edc45708e925bbf5c8703243",
                    },
                    {
                        "name": "mothership-vibe-0.4.0-1-x86_64.pkg.tar.zst",
                        "size": 32420911,
                        "browser_download_url": "https://github.com/climin-ai/mothership-vibe/releases/download/v0.4.0/mothership-vibe-0.4.0-1-x86_64.pkg.tar.zst",
                        "digest": "sha256:c1fcdb82649ae6e7e0e52910fb7f4f94eb0942c0f3a00b7abd762a774efdeac9",
                    },
                ],
            }
        ]
        normalized = normalize_project(self.msv_product, sample_release)
        self.assertEqual(normalized["status"], "available")
        self.assertEqual(normalized["latest"]["tag_name"], "v0.4.0")
        self.assertEqual(normalized["latest"]["release_channel"], "stable")
        self.assertEqual([a["rule_id"] for a in normalized["latest"]["assets"]], ["deb", "rpm", "arch"])
        for a in normalized["latest"]["assets"]:
            self.assertEqual(len(a["sha256"]), 64)

    def test_checksum_extraction(self):
        asset = {
            "name": "Your-UI-v1.0.0.apk",
            "digest": "sha256:c4c67e3683ed5efcc4b91e65ad2df33371fff9113cc7ade75f31f1c834d504ab",
        }
        self.assertEqual(
            extract_checksum(asset),
            "c4c67e3683ed5efcc4b91e65ad2df33371fff9113cc7ade75f31f1c834d504ab",
        )

    def test_atomic_write_preserves_sentinel_and_cleans_temp_on_failure(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            manifest_file = Path(tmpdir) / "release_manifest.json"
            sentinel_data = {"sentinel": "must_not_be_overwritten"}
            with open(manifest_file, "w", encoding="utf-8") as f:
                json.dump(sentinel_data, f)

            with mock.patch("scripts.update_release_manifest.os.replace", side_effect=OSError("disk full")):
                with self.assertRaises(OSError):
                    write_manifest_atomic(manifest_file, {"broken": True})

            with open(manifest_file, "r", encoding="utf-8") as f:
                self.assertEqual(json.load(f), sentinel_data)
            leftover_temps = list(Path(tmpdir).glob("manifest_*.tmp"))
            self.assertEqual(leftover_temps, [])

    def test_reject_non_https_browser_download_url(self):
        insecure_release = [
            {
                "id": 999,
                "tag_name": "v1.0.0",
                "name": "Malicious Release",
                "draft": False,
                "prerelease": False,
                "published_at": "2026-11-01T00:00:00Z",
                "html_url": "https://github.com/zvirox/your-tv-friend/releases/tag/v1.0.0",
                "assets": [
                    {
                        "name": "Your-UI-v1.0.0.apk",
                        "size": 1000,
                        "browser_download_url": "javascript:alert(1)",
                    }
                ],
            }
        ]
        normalized = normalize_project(self.ytf_product, insecure_release)
        self.assertEqual(len(normalized["latest"]["assets"]), 0)

    def test_checksum_validation_rejects_non_hex(self):
        self.assertIsNone(extract_checksum({"name": "package.deb", "digest": "sha256:<script>alert(1)</script>"}))
        self.assertIsNone(extract_checksum({"name": "package.deb", "digest": "sha256:1234abcd"}))

    def test_reject_non_github_asset_url_and_bad_html_url(self):
        untrusted_release = [
            {
                "id": 1001,
                "tag_name": "v1.2.3",
                "name": "Untrusted Host Release",
                "draft": False,
                "prerelease": False,
                "published_at": "2026-12-01T00:00:00Z",
                "html_url": "https://evil.example/fake-release",
                "assets": [
                    {
                        "name": "mothership-vibe_1.2.3_amd64.deb",
                        "size": 1000,
                        "browser_download_url": "https://evil.example/mothership-vibe_1.2.3_amd64.deb",
                    }
                ],
            }
        ]
        normalized = normalize_project(self.msv_product, untrusted_release)
        self.assertEqual(len(normalized["latest"]["assets"]), 0)
        self.assertEqual(normalized["latest"]["html_url"], "https://github.com/climin-ai/mothership-vibe/releases")
        self.assertEqual(normalized["history"][0]["html_url"], "https://github.com/climin-ai/mothership-vibe/releases")

    def test_reject_unsafe_asset_filenames(self):
        bad_release = [
            {
                "id": 1002,
                "tag_name": "v1.2.4",
                "name": "Unsafe Filename Release",
                "draft": False,
                "prerelease": False,
                "published_at": "2026-12-02T00:00:00Z",
                "html_url": "https://github.com/climin-ai/mothership-vibe/releases/tag/v1.2.4",
                "assets": [
                    {
                        "name": "evil;id_amd64.deb",
                        "size": 1000,
                        "browser_download_url": "https://github.com/climin-ai/mothership-vibe/releases/download/v1.2.4/evil;id_amd64.deb",
                    },
                    {
                        "name": "$(whoami).x86_64.rpm",
                        "size": 1000,
                        "browser_download_url": "https://github.com/climin-ai/mothership-vibe/releases/download/v1.2.4/$(whoami).x86_64.rpm",
                    },
                    {
                        "name": "bad..name.pkg.tar.zst",
                        "size": 1000,
                        "browser_download_url": "https://github.com/climin-ai/mothership-vibe/releases/download/v1.2.4/bad..name.pkg.tar.zst",
                    },
                ],
            }
        ]
        normalized = normalize_project(self.msv_product, bad_release)
        self.assertEqual(len(normalized["latest"]["assets"]), 0)

    def test_atomic_write_success(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            manifest_file = Path(tmpdir) / "release_manifest.json"
            test_manifest = {"generated_at": "2026-11-07T00:00:00Z", "projects": []}
            write_manifest_atomic(manifest_file, test_manifest)
            self.assertTrue(manifest_file.exists())
            with open(manifest_file, "r", encoding="utf-8") as f:
                self.assertEqual(json.load(f), test_manifest)


if __name__ == "__main__":
    unittest.main()
