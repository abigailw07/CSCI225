import {
    getCurrentUser,
    saveBugReport
} from "./MathQuizTrialFirebase.js";

const bugReportForm = document.getElementById("bug-report-form");
const bugReportMessage = document.getElementById("bug-report-message");

bugReportForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    try {
        const user = await getCurrentUser();

        if (!user) {
            bugReportMessage.textContent =
                "Please sign in with Google before submitting a bug report.";
            return;
        }

        const reportData = {
            title: document.getElementById("bug-title").value.trim(),
            description: document.getElementById("bug-description").value.trim(),
            page: document.getElementById("bug-page").value
        };

        await saveBugReport(reportData);

        bugReportMessage.textContent =
            "Thank you! Your bug report was submitted successfully.";

        bugReportForm.reset();

    } catch (error) {
        console.error("Bug report error:", error);

        bugReportMessage.textContent =
            "Something went wrong. Please try again.";
    }
});
