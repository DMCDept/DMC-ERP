jQuery(window).ready(
    function () {
        initMainStyle();
        CheckEmployee();
    }
);

function initMainStyle() {
    $("#navbarSupportedContent").attr("data-navbarbg", "skin5");
    $(".left-sidebar").attr("data-sidebarbg", "skin5");
    $(".logo-text").text("Security");
    $(".dt-button").addClass("btn btn-info");
}
function CheckEmployee() {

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
                GetCurrentEmployee();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}
function GetCurrentEmployee() {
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
    argument.push(''); //ContactQID
    argument.push(''); //JobQID
    argument.push(''); //LocationQID
    argument.push(''); //DepartmentQID
    argument.push(''); //CurrencyQID
    argument.push(''); //ClassQID
    argument.push(''); //CategoryQID
    argument.push(''); //DivisionQID
    argument.push(''); //SectorQID
    argument.push(''); //SectionQID
    argument.push(''); //GroupQID
    argument.push(''); //iAccountQID
    argument.push(''); //iUser
    argument.push(''); //iMessage
    argument.push(''); //iMessageText
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_CurrenEmployee_Sp_Qry";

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
                GetEmployee(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDevices", "before");
            }
        });
}
function GetEmployee(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDevices", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];

        let employee = $('#inputhiddenEmployee').val();

        if (employee === '') {
            $('#inputhiddenEmployee').val(iQID);
            Devices_Qry();
            GenrateLangTabs();
        }
    }
}

//Devices
function Devices_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#DevicesLoad").removeClass("d-none");

    var argument = [];
    argument.push(''); //iQID
    let ContactQID = jQuery('#SelectContact').val();
    if (jQuery('#SelectContact').val() !== '') {
        ContactQID = jQuery('#SelectContact').val();
    }
    argument.push(ContactQID);//ContactQID
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push(''); //Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Devices.asmx/iSys_Devices_Sp_Qry";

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
                ShowDevices(response.d);
                ShowDevicesResults(response.d);
                $("#DevicesLoad").addClass("d-none");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDevices", "before");
            }
        });

}
function ShowDevicesResults(result) {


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
        AlertDissmissalText(msg, cls, "#divDevices", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function ShowDevices(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDevices", "before");
        return;
    }
    jQuery('#tbodyDevices').html('');

    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iVID = row["iVID"];
        let RegisterQID = row["RegisterQID"];
        let IPAddress = row["IPAddress"];
        let HosName = row["HosName"];
        let UserName = row["UserName"];
        let IsActive = row["IsActive"];
        let Notes = row["Notes"];
        let iLangIPAddress = row["iLangIPAddress"];
        //let iLangHosName = row["iLangHosName"];
        //let iLangUserName = row["iLangUserName"];
        //let iLangNotes = row["iLangNotes"];
        let ContactQID = row["ContactQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        //let iLangContactQID_Name = row["iLangContactQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-iVID">' + iVID + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-ContactQID_Name">' + ContactQID_Name + '</td>';

        if (IsActive === 'True')
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-IsActive" checked disabled="">' + '</td>';
        else
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-IsActive" disabled="">' + '</td>';

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Notes">' + Notes + '</td>';


        rowdetails += '<td class="text-center">';
        //table row Controls
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Devices_View(this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Devices_View(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';


        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyDevices').append(rowdetails);
}

//Save
function Devices_Save() {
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

    let iQID = $('#inputhiddenDevices').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
    }

    let ContactQID = jQuery('#SelectContactInputs').val();
    argument.push(ContactQID);//ContactQID
    argument.push('');//RegisterQID
    let IPAddress = jQuery('#inputContactIP').val();
    argument.push(IPAddress);//IPAddress
    argument.push(IPAddress);//HosName
    argument.push(IPAddress);//UserName
    let IsActive = '';
    if ($("#checkboxActive").is(':checked'))
        IsActive = true;
    else
        IsActive = false;
    argument.push(IsActive);//IsActive
    var standardDiv = jQuery('#DataTabStandard');
    var Notes = standardDiv.find('#textareaNotes').val();
    argument.push(Notes);//Notes

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Sys/Devices.asmx/iSys_Devices_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Sys/Devices.asmx/iSys_Devices_Sp_Upd";
    }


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
                if (iQID === '') ShowNewDevices(response.d);
                else UpdateDevicesRow(response.d);
                saveTableLocalizations(response.d);
                clearForm();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function ShowNewDevices(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iVID = row["iVID"];
        let ContactQID = row["ContactQID"];
        let RegisterQID = row["RegisterQID"];
        let IPAddress = row["IPAddress"];
        let HosName = row["HosName"];
        let UserName = row["UserName"];
        let IsActive = row["IsActive"];
        let Notes = row["Notes"];
        let iLangIPAddress = row["iLangIPAddress"];
        //let iLangHosName = row["iLangHosName"];
        //let iLangUserName = row["iLangUserName"];
        //let iLangNotes = row["iLangNotes"];
        let ContactQID_Name = row["ContactQID_Name"];
        //let iLangContactQID_Name = row["iLangContactQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-iVID">' + iVID + '</td>';
        newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-ContactQID_Name">' + ContactQID_Name + '</td>';
        if (IsActive === 'True')
            newrowdetails += '<td class="align-middle text-center"><input type="checkbox" id="' + iQID + '-IsActive" checked disabled=""></td>';
        else
            newrowdetails += '<td class="align-middle text-center"><input type="checkbox" id="' + iQID + '-IsActive" disabled=""></td>';
        newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Notes">' + Notes + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Devices_View(this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Devices_View(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';


    }

    $('#tbodyDevices').prepend(newrowdetails);

}
function UpdateDevicesRow(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var row = rows.iData[0];
    let iQID = row["iQID"];
    let iVID = row["iVID"];
    let ContactQID = row["ContactQID"];
    let RegisterQID = row["RegisterQID"];
    let IPAddress = row["IPAddress"];
    let HosName = row["HosName"];
    let UserName = row["UserName"];
    let IsActive = row["IsActive"];
    let Notes = row["Notes"];
    let iLangIPAddress = row["iLangIPAddress"];
    //let iLangHosName = row["iLangHosName"];
    //let iLangUserName = row["iLangUserName"];
    //let iLangNotes = row["iLangNotes"];
    let ContactQID_Name = row["ContactQID_Name"];
        //let iLangContactQID_Name = row["iLangContactQID_Name"];

    //$('#inputhiddenDevices').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');
        
    UpdRow.find('#' + iQID + '-iVID').text(iVID);
    UpdRow.find('#' + iQID + '-ContactQID_Name').text(ContactQID_Name);
    UpdRow.find('#' + iQID + '-Notes').text(Notes);

    if (IsActive === true || IsActive === 'True')
        $('#' + iQID + '-IsActive').prop("checked", true);
    else
        $('#' + iQID + '-IsActive').prop("checked", false);
}
function saveTableLocalizations(result) {
    var rows = JSON.parse(result);


    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var iQID = $('#inputhiddenDevices').val();


    var langArgu = [];

    let ObjectName = '[iSys].[Devices]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    let Notes = document.querySelectorAll("[id='textareaNotes']");

    for (il = 0; il < LangRows.length; ++il) {

        let ill = il + 1;

        var NodeName = LangRows[il];
        let LangNotes = Notes[ill].value;

        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);
        Field = 'Notes|' + LangNotes;
        langArgu.push(Field);

    }

    var data = { Credential: arr, Data: langArgu };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/Save";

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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDevices", "before");
            }
        });
}

//Delete
function Devices_Delete() {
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


    let iQID = $('#inputhiddenDevices').val();
    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Devices.asmx/iSys_Devices_Sp_Del";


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
                clearForm();
                Devices_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });

}

//View
function Devices_View(iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#divContactIP').addClass('d-none');

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    argument.push(iQID); //iQID
    argument.push(''); //ContactQID
    argument.push('');//Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sys/Devices.asmx/iSys_Devices_Sp_Qry";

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
                ViewDevices(response.d);
                //clearForm();
                jQuery('#divContactIP').removeClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDevices", "before");
            }
        });


}
function ViewDevices(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDevices", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iVID = row["iVID"];
    let ContactQID = row["ContactQID"];
    let ContactQID_Name = row["ContactQID_Name"];
    let RegisterQID = row["RegisterQID"];
    let IPAddress = row["IPAddress"];
    let HosName = row["HosName"];
    let UserName = row["UserName"];
    let IsActive = row["IsActive"];
    let Notes = row["Notes"];

    jQuery('#inputhiddenDevices').val(iQID);

    let contactOPtion = '<option id="selectedcontactOPtion" value="' + ContactQID + '"  disapled>' + ContactQID_Name + '</option>\n';
    jQuery('#SelectContactInputs').append(contactOPtion);
    jQuery('#SelectContactInputs').val(ContactQID);
    $("#SelectContactInputs").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    jQuery('#inputContactIP').val(IPAddress);

    if (IsActive === true || IsActive === 'True')
        $("#checkboxActive").prop("checked", true);
    else
        $("#checkboxActive").prop("checked", false);

    jQuery('#inputiVID').val(iVID);
    jQuery('#inputIPAddress').val(IPAddress);
    jQuery('#inputHosName').val(HosName);
    jQuery('#inputUserName').val(UserName);

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaNotes').val(Notes);
    //let Notestxt = document.querySelectorAll("[id='textareaNotes']");
    //Notestxt[0].value = Notes;
    //for (ll = 1; ll < rows.iDataLocalize.length; ++ll) {
    //    //let ill = ll + 1;
    //    var langRow = rows.iDataLocalize[ll];
    //    var ColumnName = langRow["ColumnName"];
    //    var DataText = langRow["DataText"];

    //    if (ColumnName === 'Notes')
    //        Notestxt[ill].value = DataText;
    //}
}

//localization tabs
function GenrateLangTabs() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    var data = { Credential: arr };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/GenrateLangTabs";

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
                ShowLanguage(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDevices", "before");
            }
        });
}
function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divDevices", "before");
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

//Clear
function clearForm() {
    $('#inputhiddenDevices').val('');
    jQuery('#inputContactIP').val('');
    $("#checkboxActive").prop("checked", false);
    let Notes = document.querySelectorAll("[id='textareaNotes']");
    Notes[0].value = "";
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');
    for (il = 0; il < LangRows.length; ++il) {
        Notes[il].value = "";
    }

    jQuery('#SelectContactInputs').val('');
    $("#SelectContactInputs").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#selectedcontactOPtion").remove();

    jQuery('#inputiVID').val("");
    jQuery('#inputIPAddress').val("");
    jQuery('#inputHosName').val("");
    jQuery('#inputUserName').val("");
}

//filter
function selectContactCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Contact = jQuery('#SelectContact').val();

    if (Contact !== 'Load') {
        return;
    }
    jQuery('#loadContact').removeClass(["d-none"]);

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
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_SelectCommands_Sp_Qry";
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
                jQuery('#loadContact').addClass(["d-none"]);
                jQuery('#loadContactoption').remove();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContact", "before");
            }
        });


}
function initContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupContactoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContact", "before");
        return;
    }

    let Contactoption = '<optgroup id="optgroupContactoptions" label="Contact List">\n';

    if (rows.iData.length === 0) {
        Contactoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactName = row["Name"];
        Contactoption += '<option value="' + iQID + '">' + ContactName + '</option>\n';
    }
    Contactoption += '</optgroup>';
    jQuery('#SelectContact').append(Contactoption);
}

//selectCommandInputs
function selectContactCommandInputs() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Contact = jQuery('#SelectContactInputs').val();

    if (Contact !== 'Load') {
        return;
    }
    jQuery('#loadContactInput').removeClass(["d-none"]);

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
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_SelectCommands_Sp_Qry";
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
                initContactCommandInputs(response.d);
                jQuery('#loadContactInput').addClass(["d-none"]);
                jQuery('#loadContactInputoption').remove();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContact", "before");
            }
        });


}
function initContactCommandInputs(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContactInputs", "before");
        return;
    }

    let Contactoption = '<optgroup id="optgroupContactInputs" label="Contact List">\n';

    if (rows.iData.length === 0) {
        Contactoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactName = row["Name"];
        Contactoption += '<option value="' + iQID + '">' + ContactName + '</option>\n';
    }
    Contactoption += '</optgroup>';
    jQuery('#SelectContactInputs').append(Contactoption);
}