//SkillQID  
function selectSkillCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let skill = jQuery('#SelectSkill').val();

    if (skill !== 'Load') {
        return;
    }
    jQuery('#loadSkill').removeClass('d-none');
    jQuery('#LoadSelectSkill').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Skills.asmx/iHrE_Skills_Sp_Qry";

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
                initSkillCommands(response.d);
                jQuery('#loadSkill').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSkill", "after");
            }
        });


}

function initSkillCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupSkillsoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSkill", "after");
        return;
    }
    let Skillsoption = '<optgroup id="optgroupSkillsoptions" label="Skill List">\n';

    if (rows.iData.length === 0) {
        Skillsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let SkillName = row["Name"];
        Skillsoption += '<option value="' + iQID + '">' + SkillName + '</option>\n';
    }
    Skillsoption += '</optgroup>';
    jQuery('#SelectSkill').append(Skillsoption);
}
