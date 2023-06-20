
//TypeQID
function selectTypeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let type = jQuery('#SelectType').val();

    if (type !== 'Load') {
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
    var srv = "/iServices/Core/HrE/Skill_Types.asmx/iHrE_Skill_Types_Sp_Qry";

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
                $("#loadType").addClass(["d-none"]);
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


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "after");
        return;
    }
    
    let typeoption = '<optgroup id="optgrouptypeoptions" label="Types List">\n';

    if (rows.iData.length === 0) {
        typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let TypeName = row["Name"];
        typeoption += '<option value="' + iQID + '">' + TypeName + '</option>\n';
    }
    typeoption += '</optgroup>';
    jQuery('#SelectType').append(typeoption);
}

function initTypeQID(argu) {
    jQuery('#labelTypeQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelTypeQID').text('Please Select TypeQID');
        $("#loadType").removeClass(["d-none"]);
    }
}


