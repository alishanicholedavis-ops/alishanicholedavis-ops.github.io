// Format the copyable report after the browser validates the HTML form.
window.onload = function () {
    var form = document.getElementById("correction-form");
    var result = document.getElementById("correction-result");
    var report = document.getElementById("correction-report");

    form.onsubmit = function () {
        var fields = form.elements;
        var sources = fields.verificationSource;
        var checkedSources = "";
        var reportText = "Queen City Cats directory correction\n\n" +
            "Organization: " + fields.organizationName.value + "\n" +
            "Update: " + fields.correctionType.value + "\n\n" +
            fields.correctionDetails.value + "\n\n" +
            "Duration: " + fields.changeDuration.value + "\n" +
            "Confidence: " + fields.correctionConfidence.value + "/5";

        if (fields.verifiedAt.value) {
            reportText += "\nConfirmed (local date and time): " + fields.verifiedAt.value.replace("T", " ");
        }
        if (fields.sourceCount.value) {
            reportText += "\nNumber of sources checked: " + fields.sourceCount.value;
        }
        for (var i = 0; i < sources.length; i++) {
            if (sources[i].checked) {
                checkedSources += "\n- " + sources[i].value;
            }
        }
        if (checkedSources) {
            reportText += "\nSources checked:" + checkedSources;
        }
        if (fields.reporterName.value) {
            reportText += "\n\nName: " + fields.reporterName.value;
        }
        if (fields.reporterEmail.value) {
            reportText += "\n\nReply email: " + fields.reporterEmail.value;
        }

        report.value = reportText;
        result.hidden = false;
        report.focus();
        return false;
    };

    form.oninput = function () {
        result.hidden = true;
    };

    form.onreset = function () {
        result.hidden = true;
    };

    document.getElementById("prepare-correction").disabled = false;
};
