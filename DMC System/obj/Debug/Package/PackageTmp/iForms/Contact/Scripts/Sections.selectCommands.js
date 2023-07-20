
//SectionQID
function selectSectionCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadSection").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//SectionQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Sections.asmx/iCnt_Sections_Sp_Qry";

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
                initSectionCommands(response.d);
                $("#loadSection").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSection", "after");
            }
        });


}

function initSectionCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#SelectSection').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSection", "after");
        return;
    }
    
    let sectionoption = '<option value="">Select Section</option>\n';
    sectionoption += '<optgroup id="optgroupsectionoptions" label="Section List">\n';

    if (rows.iData.length === 0) {
        sectionoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let SectionName = row["Name"];
        sectionoption += '<option value="' + iQID + '">' + SectionName + '</option>\n';
    }
    sectionoption += '</optgroup>';
    jQuery('#SelectSection').append(sectionoption);
}