jQuery(window).ready(
    function () {
        InitYears();
    }
);

//QRY Main table
function Years_Qry() {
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
    argument.push('');//iQID
    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where
    let Keyword = "%"+jQuery('#inputSearch').val() +"%";
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Years.asmx/HrP_Years_Qry";

    jQuery('#YearsLoad').addClass("d-none");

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

                ShowYears(response.d);
                ShowYearsResults(response.d);


            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divYears", "before");
            }
        });


}
function ShowYears(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyYears').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divYears", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"]
        var iUID = row["iUID"]
        var Name = row["Name"]
        var PersonalFromDate = row["PersonalFromDate"]
        var PersonalToDate = row["PersonalToDate"]
        var SalaryFromDate = row["SalaryFromDate"]
        var SalaryToDate = row["SalaryToDate"]
        var IsClosed = row["IsClosed"]
        var IsActivated = row["IsActivated"]

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-PersonalFromDateField">' + PersonalFromDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-PersonalToDateField">' + PersonalToDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-SalaryFromDateField">' + SalaryFromDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-SalaryToDateField">' + SalaryToDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsClosedField">' + IsClosed + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsActivatedField">' + IsActivated + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Years_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Years_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyYears').append(rowdetails);

}
function ShowYearsResults(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divYears", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divYears_Grid", "after");
        return;
    }

    let inputlang = '';



    for (il = 0; il < rows.iDataLang.length; ++il) {
        let lang = '';
        let langContent = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        if (inputlang !== '')
            inputlang += ',';


        var langlink = '';
        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

        var langtab = '';
        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

        lang = lang + langlink;
        jQuery('#ulLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabContent').append(langContent);
        inputlang += NodeName;
    }


    $('#inputhiddenLangs').val(inputlang);
    $("#langdefLbl").eq(0).addClass(["active"]);
    $("#DataTabStandard").addClass(["active"]);

}

//Insert Years
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveYears();
    }
    else {
        updateData();
    }
}
function saveYears() {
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


    argument.push(''); //iQID

    var standardDiv = jQuery('#DataTabStandard');

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    var Name = standardDiv.find('#inputName').val();
    argument.push(Name); //Name

    let PersonalFromDate = jQuery('#inputPersonalFromDate').val();
    argument.push(PersonalFromDate); //StartDate

    let PersonalToDate = jQuery('#inputPersonalToDate').val();
    argument.push(PersonalToDate); //end date

    let SalaryFromDate = jQuery('#inputSalaryFromDate').val();
    argument.push(SalaryFromDate); //StartDate

    let SalaryToDate = jQuery('#inputSalaryToDate').val();
    argument.push(SalaryToDate); //end date


    let IsClosed = '';
    if ($("#checkboxIsClosed").is(':checked'))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed); //IsClosed

    let checkboxIsActivated = '';
    if ($("#checkboxIsActivated").is(':checked'))
        checkboxIsActivated = true;
    else
        checkboxIsActivated = false;
    argument.push(checkboxIsActivated);//IsActivated


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Years.asmx/HrP_Years_Ins";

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
                ShowNewYears(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divYears", "before");
            }
        }
    );
}
function ShowNewYears(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWeek_Plans", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"]
        var iUID = row["iUID"]
        var Name = row["Name"]
        var PersonalFromDate = row["PersonalFromDate"]
        var PersonalToDate = row["PersonalToDate"]
        var SalaryFromDate = row["SalaryFromDate"]
        var SalaryToDate = row["SalaryToDate"]
        var IsClosed = row["IsClosed"]
        var IsActivated = row["IsActivated"]

        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-PersonalFromDateField">' + PersonalFromDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-PersonalToDateField">' + PersonalToDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-SalaryFromDateField">' + SalaryFromDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-SalaryToDateField">' + SalaryToDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-IsClosedField">' + IsClosed + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-IsActivatedField">' + IsActivated + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Years_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Years_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';

        rownumber++;
        newrowdetails += '</tr>';
    }
    $('#tbodyYears').append(newrowdetails);

}

//Get Data
function Years_View(event, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    argument.push(iQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Years.asmx/HrP_Years_Qry";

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
                if (event === 'ViewCick') {
                    ViewYears(response.d);
                    Years_Period_Qry();
                }
                if (event === 'DeleteCick') {
                    deleteYear(iQID);
                }
                    
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkillTypes", "before");
            }
        });


}
function ViewYears(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"]
    var iUID = row["iUID"]
    var Name = row["Name"]
    var PersonalFromDate = row["PersonalFromDate"]
    var PersonalToDate = row["PersonalToDate"]
    var SalaryFromDate = row["SalaryFromDate"]
    var SalaryToDate = row["SalaryToDate"]
    var IsClosed = row["IsClosed"]
    var IsActivated = row["IsActivated"]
    var iAccountQID = row["iAccountQID"]
    var iEntry = row["iEntry"]
    var iEntryTime = row["iEntryTime"]
    var iEntrySystem = row["iEntrySystem"]
    var iEntryDevice = row["iEntryDevice"]
    var iModify = row["iModify"]
    var iModifyTime = row["iModifyTime"]
    var iModifySystem = row["iModifySystem"]
    var iModifyDevice = row["iModifyDevice"]


    $('#inputhiddeniQID').val(iQID);

    //basictab    
    var standardDiv = jQuery('#DataTabStandard');

    jQuery('#inputiUID').val(iUID);
    standardDiv.find('#inputName').val(Name);

    


    if (IsClosed === true || IsClosed === 'True')
        $("#checkboxIsClosed").prop("checked", true);
    else
        $("#checkboxIsClosed").prop("checked", false);


    if (IsActivated === true || IsActivated === 'True')
        $("#checkboxIsActivated").prop("checked", true);
    else
        $("#checkboxIsActivated").prop("checked", false);

    jQuery('#inputPersonalFromDate').val(PersonalFromDate);
    jQuery('#inputPersonalToDate').val(PersonalToDate);

    jQuery('#inputSalaryFromDate').val(SalaryFromDate);
    jQuery('#inputSalaryToDate').val(SalaryToDate);

    //trackingtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

//Update Years
function updateData() {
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

    let iQID = jQuery('#inputhiddeniQID').val();

    argument.push(iQID); //iQID
    argument.push(iQID); //iQIDOld

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let PersonalFromDate = jQuery('#inputPersonalFromDate').val();
    argument.push(PersonalFromDate); //StartDate

    let PersonalToDate = jQuery('#inputPersonalToDate').val();
    argument.push(PersonalToDate); //end date

    let SalaryFromDate = jQuery('#inputSalaryFromDate').val();
    argument.push(SalaryFromDate); //StartDate

    let SalaryToDate = jQuery('#inputSalaryToDate').val();
    argument.push(SalaryToDate); //end date

    let IsClosed = '';
    if ($("#checkboxIsClosed").is(':checked'))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed);//is Closed


    let checkboxIsActivated = '';
    if ($("#checkboxIsActivated").is(':checked'))
        checkboxIsActivated = true;
    else
        checkboxIsActivated = false;
    argument.push(checkboxIsActivated); //is Activated


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Years.asmx/HrP_Years_upd";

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
                UpdateYearsRow(argument);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divYears", "before");
            }
        }
    );

}
function UpdateYearsRow(data) {
    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddeniQID').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];
    let PersonalFromDate = row[4];
    let PersonalToDate = row[5];
    let SalaryFromDate = row[6];
    let SalaryToDate = row[7];
    let IsClosed = row[8];
    let IsActivated = row[9];


    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-PersonalFromDateField').text(PersonalFromDate);
    UpdRow.find('#' + iQID + '-PersonalToDateField').text(PersonalToDate);
    UpdRow.find('#' + iQID + '-SalaryFromDateField').text(SalaryFromDate);
    UpdRow.find('#' + iQID + '-SalaryToDateField').text(SalaryToDate);
    UpdRow.find('#' + iQID + '-IsClosedField').text(IsClosed);
    UpdRow.find('#' + iQID + '-IsActivatedField').text(IsActivated);

}

//delete 
function deleteYear(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Years_Delete() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = $('#inputhiddeniQID').val();
    var argument = [];

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/iHrP/Years.asmx/HrP_Years_del";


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
                Years_Qry();
                $('#inputhiddeniQID').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divYears", "before");
            }
        });
}

//clear pop-up
function clearData() {
   
      //basictab    
    jQuery('#inputiUID').val('');
    //jQuery('#inputName').val('');

    jQuery("#checkboxIsClosed").prop("checked", false);

    jQuery("#checkboxIsActivated").prop("checked", false);

    jQuery('#inputPersonalFromDate').val('');
    jQuery('#inputPersonalToDate').val('');

    jQuery('#inputSalaryFromDate').val('');
    jQuery('#inputSalaryToDate').val('');

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputName').val('');
    }
    $('#inputhiddeniQID').val('');

    //trackingtab
    jQuery('#labeliQID').text('-----');
    jQuery('#labeliAccountQID').text('-----');
    jQuery('#labeliEntry').text('-----');
    jQuery('#labeliEntryTime').text('-----');
    jQuery('#labeliEntrySystem').text('-----');
    jQuery('#labeliEntryDevice').text('-----');
    jQuery('#labeliModify').text('-----');
    jQuery('#labeliModifyTime').text('-----');
    jQuery('#labeliModifySystem').text('-----');
    jQuery('#labeliModifyDevice').text('-----');

}

//intiation
function InitYears() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                jQuery('#YearsLoad').removeClass("d-none");
                
                Years_Qry();
                
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}