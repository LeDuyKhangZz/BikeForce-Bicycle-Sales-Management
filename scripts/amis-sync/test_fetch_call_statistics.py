import base64
import sys
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import Mock, patch

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_call_statistics as report70


class DailyReport70RequestTest(unittest.TestCase):
    def test_request_uses_exact_vietnam_day_and_custom_period(self) -> None:
        report_day = datetime(2026, 9, 10, tzinfo=timezone(timedelta(hours=7)))
        body = report70.request_body(report_day)
        data = body["CustomPagingData"]["Data"]

        self.assertEqual(data["Period"], 0)
        self.assertEqual(data["FromDate"], "2026-09-09T17:00:00.000Z")
        self.assertEqual(data["ToDate"], "2026-09-10T16:59:59.999Z")

    def test_request_keeps_report_columns(self) -> None:
        report_day = datetime(2026, 9, 10, tzinfo=report70.VN_TZ)
        columns = base64.b64decode(report70.request_body(report_day)["Columns"]).decode("utf-8")

        self.assertIn("QuantityOfCalled", columns)
        self.assertIn("TotalCallTime", columns)

    def test_normalize_rows_keeps_total_call_time(self) -> None:
        rows = report70.normalize_rows({"Data": [{
            "Code": "VP-TLS-005", "FullName": "Huỳnh Tố Vy",
            "QuantityOfCall": 5, "QuantityOfCalled": 5,
            "TotalCallAwayTime": 120, "TotalCallIncomingTime": 60,
            "TotalCallTime": 180,
        }]})

        self.assertEqual(rows[0]["total_quantity"], 5)
        self.assertEqual(rows[0]["called_quantity"], 5)
        self.assertEqual(rows[0]["total_duration_seconds"], 180)
        payload = report70.build_snapshot_payload(rows, "2026-12-05", "2026-12-05T04:00:00Z")
        self.assertEqual(payload[0]["account_name"], "__CRM70__:2026-12-05:VP-TLS-005")
        self.assertEqual(payload[0]["call_duration"], "CRM_TOTAL:180 giây")
        self.assertEqual(payload[0]["conversations"], 5)
        self.assertEqual(payload[0]["outgoing_calls"], 5)

    def test_snapshot_key_is_daily_not_monthly(self) -> None:
        self.assertEqual(
            report70.crm_snapshot_key("2026-09-10", "VP-TLS-003"),
            "__CRM70__:2026-09-10:VP-TLS-003",
        )

    def fetch_with_statuses(self, *statuses: int) -> list[str]:
        responses = [
            Mock(status_code=status, ok=status == 200, json=lambda: {"Success": True, "Data": []})
            for status in statuses
        ]
        with patch.object(report70, "BEARER_TOKEN", "test"), patch.object(
            report70.requests, "post", side_effect=responses
        ) as post:
            try:
                report70.fetch(datetime(2026, 12, 25, tzinfo=report70.VN_TZ))
            finally:
                self.called = ["g2" if "/g2/" in call.args[0] else "g1" for call in post.call_args_list]
        return self.called

    def test_fetch_uses_only_g2_when_accepted(self) -> None:
        self.assertEqual(self.fetch_with_statuses(200), ["g2"])

    def test_fetch_falls_back_to_g1_when_g2_rejects_session(self) -> None:
        self.assertEqual(self.fetch_with_statuses(401, 200), ["g2", "g1"])

    def test_fetch_reports_expired_only_after_both_reject(self) -> None:
        with self.assertRaises(SystemExit):
            self.fetch_with_statuses(401, 401)
        self.assertEqual(self.called, ["g2", "g1"])


if __name__ == "__main__":
    unittest.main()
