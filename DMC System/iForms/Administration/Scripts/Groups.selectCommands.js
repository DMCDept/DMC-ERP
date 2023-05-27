
//GroupQID
function selectGroupsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let group = jQuery('#SelectGroup').val();

    if (group !== 'Load') {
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
    argument.push('');//GroupQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Groups.asmx/iCnt_Groups_Sp_Qry";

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
                initGroupsCommands(response.d);
                $("#loadGroup").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectGroup", "after");
            }
        });


}

function initGroupsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectGroup", "after");
        return;
    }
    
    let groupoption = '<optgroup id="optgroupgroupoptions" label="Groups List">\n';

    if (rows.iData.length === 0) {
        groupoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        groupoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    groupoption += '</optgroup>';
    jQuery('#SelectGroup').append(groupoption);
}

function initGroupQID(argu) {
    jQuery('#labelGroupQID').text(argu);
    if (argu !== "Load") getName(argu);
    if (argu === "Load") {
        jQuery('#labelGroupQID').text('Please Select GroupQID');
        $("#loadGroup").removeClass(["d-none"]);
    }
}

function getName(iQID) {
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
    argument.push('');//GroupQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Groups.asmx/iCnt_Groups_Sp_Qry";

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
                initName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectGroup", "after");
            }
        });


}

function initName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divGroups", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var GroupQID = row["iQID"];
    var GroupQID_Name = row["Name"];

    $('#inputhiddenName').val(GroupQID_Name);
}
