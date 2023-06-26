
//ClassQID
function selectClassificationCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let classification = jQuery('#SelectClassification').val();

    if (classification !== 'Load') {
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
                AlertDissmissalText(err, "Danger", "#SelectClassification", "after");
            }
        });


}

function initClassificationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectClassification", "after");
        return;
    }
    
    let classificationoption = '<optgroup id="optgroupclassificationoptions" label="Classification List">\n';

    if (rows.iData.length === 0) {
        classificationoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ClassName = row["Name"];
        classificationoption += '<option value="' + iQID + '">' + ClassName + '</option>\n';
    }
    classificationoption += '</optgroup>';
    jQuery('#SelectClassification').append(classificationoption);
}

function initClassQID(argu) {
    jQuery('#labelClassQID').text(argu);
    if (argu !== "Load") getClassName(argu);
    if (argu === "Load") {
        jQuery('#labelClassQID').text('Please Select ClassQID');
        $("#loadClassification").removeClass(["d-none"]);
    }
}

function getClassName(iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(iQID);//iQID
    argument.push('');//ClassQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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
                initClassName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectClassification", "after");
            }
        });


}

function initClassName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divClassifications", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ClassQID = row["iQID"];
    var ClassQID_ClassName = row["ClassName"];

    $('#inputhiddenClassificationName').val(ClassQID_ClassName);
}
