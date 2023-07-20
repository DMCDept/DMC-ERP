
//GroupQID
function selectGroupCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadGroup').removeClass('d-none');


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
                jQuery('#loadGroup').addClass('d-none');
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

    jQuery('#SelectGroup').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectGroup", "after");
        return;
    }

    let groupoption = '<option value="">Select Group</option>\n';
    groupoption += '<optgroup id="optgroupgroupoptions" label="Groups List">\n';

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
