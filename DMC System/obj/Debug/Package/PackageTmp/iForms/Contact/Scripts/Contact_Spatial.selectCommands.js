
//ContactQID
function selectContactCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    let contact = jQuery('#SelectContact').val();

    if (contact !== 'Load') {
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
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//MilitaryQID
    argument.push('');//BusinessQID
    argument.push('');//BloodGroupQID
    argument.push('');//JobQID
    argument.push('');//SecondNationalityQID
    argument.push('');//ZoneQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//TemplateQID
    argument.push('');//RepQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry";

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
                initContactCommands(response.d);
                jQuery('#loadContact').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContact", "after");
            }
        });


}

function initContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupcontactoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContact", "after");
        return;
    }

    let contactoption = '<optgroup id="optgroupcontactoptions" label="Contact List">\n';

    if (rows.iData.length === 0) {
        contactoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        contactoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    contactoption += '</optgroup>';
    jQuery('#SelectContact').append(contactoption);
}

function getContactQID(argu) {
    jQuery('#labelContactQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelContactQID').text('Please Select ContactQID');
        jQuery('#loadContact').removeClass('d-none');
    }
    if (argu !== "Load") getContactName(argu);
}

