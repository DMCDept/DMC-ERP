//PersonQID
function selectPersonCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') {
        if (argu === jQuery('#SelectContact').val() && argu !== 'Load') {
            $("#uniPersonQIDLbl").removeClass(["d-none"]);
        }
        else {
            $("#uniPersonQIDLbl").addClass(["d-none"]);
        }
        return;
    }
    else { $("#uniPersonQIDLbl").addClass(["d-none"]); }
    
    jQuery('#loadPerson').removeClass('d-none');
    jQuery('#LoadSelectPerson').remove();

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
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_PersonsQry";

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
                initPersonCommands(response.d);
                jQuery('#loadPerson').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectPerson", "after");
            }
        });


}

function initPersonCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectPerson", "after");
        return;
    }
       
    let personsoption = '<optgroup id="optgrouppersonsoptions" label="Person List">\n';

    if (rows.iData.length === 0) {
        personsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let PersonName = row["Name"];
        personsoption += '<option value="' + iQID + '">' + PersonName + '</option>\n';
    }
    personsoption += '</optgroup>';
    jQuery('#SelectPerson').append(personsoption);
}
