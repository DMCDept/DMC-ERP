

//TypeQID
function selectTypeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let transactiontype = jQuery('#SelectType').val();

    if (transactiontype === 'Clear') {
        return;
    }
    else if (transactiontype !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Types.asmx/iWrm_Transaction_Types_Sp_Qry";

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
                initTypeCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectType", "after");
            }
        });


}

function initTypeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupTypeOptions').remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "after");
        return;
    }
    
    let typeoption = '<optgroup id="optgroupTypeOptions" label="Type List">\n';

    if (rows.iData.length === 0) {
        typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let TypeDescription = row["Description"];
        typeoption += '<option value="' + iQID + '">' + iUID + '</option>\n';
    }
    typeoption += '</optgroup>';
    jQuery('#SelectType').append(typeoption);
}

function getTypeQID(argu) {
    jQuery('#labelTypeQID').text(argu);
    if (argu === "Clear") jQuery('#labelTypeQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelTypeQID').text('Please Select TypeQID');
}

//RepQID
function selectRepsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let rep = jQuery('#SelectReps').val();

    if (rep === 'Clear') {
        return;
    }
    else if (rep !== 'Load') {
        //alert(rep);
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Reps.asmx/iCnt_Reps_Sp_Qry";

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
                initRepsCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectReps", "after");
            }
        });


}

function initRepsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupRepOptions').remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectReps", "after");
        return;
    }

    let repoption = '<optgroup id="optgroupRepOptions" label="Reps List">\n';

    if (rows.iData.length === 0) {
        repoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let RepName = row["Name"];
        let RepFlag = row["RepFlag"];
        repoption += '<option value="' + iQID + '">' + RepName + '</option>\n';
    }
    repoption += '</optgroup>';
    jQuery('#SelectReps').append(repoption);
}

function getRepQID(argu) {
    jQuery('#labelRepQID').text(argu);
    if (argu === "Clear") jQuery('#labelRepQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelRepQID').text('Please Select RepQID');
}