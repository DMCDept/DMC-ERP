
//JobQID
function selectJobCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let job = jQuery('#SelectJob').val();

    if (job !== 'Load') {
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//JobQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Jobs.asmx/iHrE_Jobs_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initJobCommands(response.d);
                $("#loadJob").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectJob", "after");
            }
        });


}

function initJobCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectJob", "after");
        return;
    }

    let joboption = '<optgroup id="optgroupjoboptions" label="Job List">\n';

    if (rows.iData.length === 0) {
        joboption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let JobName = row["Name"];
        joboption += '<option value="' + iQID + '">' + JobName + '</option>\n';
    }
    joboption += '</optgroup>';
    jQuery('#SelectJob').append(joboption);
}

function initJobQID(argu) {
    jQuery('#labelJobQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelJobQID').text('Please Select JobQID');
        $("#loadJob").removeClass(["d-none"]);
    }
}


