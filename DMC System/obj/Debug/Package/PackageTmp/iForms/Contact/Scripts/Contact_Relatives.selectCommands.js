
//RelativeQID
function selectRelativeCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') {
        if (argu === jQuery('#SelectContact').val() && argu !== 'Load') {
            $("#uniRelativeQIDLbl").removeClass(["d-none"]);
        }
        else {
            $("#uniRelativeQIDLbl").addClass(["d-none"]);
        }
        return;
    }
    else { $("#uniRelativeQIDLbl").addClass(["d-none"]); }

    jQuery('#loadRelative').removeClass('d-none');
    jQuery('#LoadSelectRelative').remove();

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
                initRelativeCommands(response.d);
                jQuery('#loadRelative').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectRelative", "after");
            }
        });


}

function initRelativeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectRelative", "after");
        return;
    }
    
    let relativesoption = '<optgroup id="optgrouprelativesoptions" label="Relative List">\n';

    if (rows.iData.length === 0) {
        relativesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let RelativeName = row["Name"];
        relativesoption += '<option value="' + iQID + '">' + RelativeName + '</option>\n';
    }
    relativesoption += '</optgroup>';
    jQuery('#SelectRelative').append(relativesoption);
}

//FamilyTieQID
function selectFamilyTieCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') {
        return;
    }
    jQuery('#loadFamilyTie').removeClass('d-none');
    jQuery('#LoadSelectFamilyTie').remove();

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
    var srv = "/iServices/Core/Cnt/FamilyTies.asmx/iCnt_Family_Ties_Sp_Qry";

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
                initFamilyTieCommands(response.d);
                jQuery('#loadFamilyTie').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectFamilyTie", "after");
            }
        });


}

function initFamilyTieCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectFamilyTie", "after");
        return;
    }
    jQuery('#optgroupfamilyTiesoptions').remove();
    let familyTiesoption = '<optgroup id="optgroupfamilyTiesoptions" label="FamilyTie List">\n';

    if (rows.iData.length === 0) {
        familyTiesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let FamilyTieName = row["Name"];
        familyTiesoption += '<option value="' + iQID + '">' + FamilyTieName + '</option>\n';
    }
    familyTiesoption += '</optgroup>';
    jQuery('#SelectFamilyTie').append(familyTiesoption);
}



