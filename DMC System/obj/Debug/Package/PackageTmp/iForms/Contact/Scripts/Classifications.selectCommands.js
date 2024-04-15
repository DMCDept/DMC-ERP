
//ClassQID
function SelectClassCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadClassification").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ClassQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By ClassName ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Classifications.asmx/iCnt_Classifications_Sp_Qry";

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
                initClassificationCommands(response.d);
                $("#loadClassification").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectClass", "after");
            }
        });


}

function initClassificationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#SelectClass').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectClass", "after");
        return;
    }
    
    let classificationoption = '<option value="">Select Classification</option>\n';
    classificationoption += '<optgroup id="optgroupclassificationoptions" label="Classification List">\n';

    if (rows.iData.length === 0) {
        classificationoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ClassName = row["ClassName"];
        classificationoption += '<option value="' + iQID + '">' + ClassName + '</option>\n';
    }
    classificationoption += '</optgroup>';
    jQuery('#SelectClass').append(classificationoption);
}
