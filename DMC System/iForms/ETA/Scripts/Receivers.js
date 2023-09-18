jQuery(window).ready(
    function () {
        InitRecivers();        
    }    
);

function initIssuersCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $('#IssuersModal').modal('show');

    var argument = [];
    argument.push(''); //iQID
    argument.push('');//Tops
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Issuers.asmx/iEta_Issuers_Sp_Qry";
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
                initIssuers(response.d);
                $("#loadIssuer").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function initIssuers(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }


    let IssuerData = '';

    if (rows.iData.length === 0) {
        IssuerData += '<p> No Data To Provide</p>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CompanyName = row["CompanyName"];
        let CompanyNameAR = row["CompanyNameAR"];
        let issuerLbl = "jQuery('#aIssuersModal').text('" + CompanyName + "');";
        IssuerData += '<div class="col-md-6 p-2">\n';
        IssuerData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + issuerLbl + 'SetIssuer(this.name);">' + CompanyName + '</button>\n';
        IssuerData += '</div>\n';

    }
    jQuery('#IssuerOptions').append(IssuerData);

}
function SetIssuer(argu) {
    jQuery('#inputhiddenIssuerQID').val(argu);
    Receivers_Qry();
}

//Save
function Receivers_Save() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;


    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    let PostalCode = jQuery('#inputPostalCode').val();
    if (PostalCode === null || PostalCode === '') {
        alert("Postal Code Can not be empty");
        return;
    }
    var Governate = jQuery('#SelectGovernate').val();
    if (Governate === null || Governate === '') {
        alert("Government Can not be empty");
        return;
    }


        var argument = [];

        let iQID = $('#inputhiddenReceivers').val();
        let event = '';

        if (iQID === '') {
            argument.push('');//iQID   0
            event = 'Insert';
        }
        else {
            argument.push(iQID);//iQID   0
            argument.push(iQID);//iQIDOld 1
            event = 'Update';
        }

        var standardDiv = jQuery('#DataTabStandard');

        let CompanyName = jQuery("#inputCompanyName").val();
        argument.push(CompanyName);//CompanyName   2
        let CompanyNameAR = jQuery('#inputCompanyNameAR').val();
        argument.push(CompanyNameAR);//CompanyNameAR    3
        var RegistrationNumber = jQuery('#inputRegistrationNumber').val();
        argument.push(RegistrationNumber);//RegistrationNumber    4
        var RegistrationDate = jQuery('#inputRegistrationDate').val();
        argument.push(RegistrationDate);//RegistrationDate   5
        var rType = jQuery('#SelectType').val();
        argument.push(rType);//rType   6
        var ActivityCode = jQuery('#SelectActivityCode').val();
        argument.push(ActivityCode);//ActivityCode   7
        var BranchId = jQuery('#inputBranchId').val();
        argument.push(BranchId);//BranchId   8
        var Country = jQuery('#SelectCountry').val();
        argument.push(Country);//FamilyName   9 

        argument.push(Governate);//Governate   10
        var RegionCity = standardDiv.find('#inputRegionCity').val();
        argument.push(RegionCity);//RegionCity  11

        let Street = standardDiv.find('#inputStreet').val();
        argument.push(Street);//Street    12    
   
        let BuildingNumber = standardDiv.find('#inputBuildingNumber').val();
        argument.push(BuildingNumber);//BuildingNumber   13


    
        argument.push(PostalCode);//PostalCode    14

        let CurrencyCode = jQuery('#SelectCurrency').val();    
        argument.push(CurrencyCode);//CurrencyCode    15
        
        let ContactQID = jQuery('#selectContactQID').val();
        argument.push(ContactQID);//ContactQID     17

            if (faltyValue(ContactQID)) { 
                alert('Contact must be selected');
                return;
            }
        let Stoped = '';
        if ($("#checkboxStoped").is(':checked'))
            Stoped = true;
        else
            Stoped = false;
        argument.push(Stoped);//Stoped    46

        let IssuerQID = jQuery('#inputhiddenIssuerQID').val();
        argument.push(IssuerQID); //IssuerQID

        var data = { Credential: arr, Data: argument };
        var datastr = JSON.stringify(data);

        var srv = "";

        if (iQID === '') {
            srv = "/iServices/Core/ETA/Receivers.asmx/iEta_Receivers_Sp_Ins";
        }
        else {
            srv = "/iServices/Core/ETA/Receivers.asmx/iEta_Receivers_Sp_Upd";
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
                    if (iQID === '') ShowNewRecivers(response.d);
                    else UpdateReciverRow(response.d);
                    //saveTableLocalizations(response.d);
                    clearForm();    
                    selectContactsCommands();
                    var message = JSON.parse(response.d);
                    AlertDissmissalText(message.iMessage, message.iClass, "#divReceivers", "before");
                },
                error: function (response, status, err) {
                    AlertDissmissalText(err, "Danger", "#divReceivers", "before");
                }
            });
    
}

function ShowNewRecivers(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var CompanyName = row["CompanyName"];
        var CompanyNameAR = row["CompanyNameAR"];
        var RegistrationDate = row["RegistrationDate"];

        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-CompanyNameField">' + CompanyName + ' - ' + CompanyNameAR + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-RegistrationDateField">' + RegistrationDate + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Receivers_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Receivers_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        newrowdetails += '</td>';
        newrowdetails += '</tr>';     
    }
    
    $('#tbodyReceivers').prepend(newrowdetails);

}

function UpdateReciverRow(result) {
    
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
        return;
    }

    var row = rows.iData[0];
    var iQID = row["iQID"];
    var CompanyName = row["CompanyName"];
    var CompanyNameAR = row["CompanyNameAR"];
    var RegistrationDate = row["RegistrationDate"];

    //$('#inputhiddenReceivers').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    UpdRow.find('#' + iQID + '-CompanyNameField').text(CompanyName + ' - ' + CompanyNameAR);
    UpdRow.find('#' + iQID + '-RegistrationDateField').text(RegistrationDate);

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

    var iQID = $('#inputhiddenReceivers').val();


    var langArgu = [];

    let ObjectName = '[iCnt].[Contacts]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    let Name = document.querySelectorAll("[id='inputRegistrationNumber']");
    let FirstName = document.querySelectorAll("[id='inputRegistrationDate']");
    let SecondName = document.querySelectorAll("[id='inputSecondName']");
    let ThirdName = document.querySelectorAll("[id='inputThirdName']");
    let FourthName = document.querySelectorAll("[id='inputBranchId']");
    let FamilyName = document.querySelectorAll("[id='inputFamilyName']");
    let Title = document.querySelectorAll("[id='inputTitle']");
    let Nickname = document.querySelectorAll("[id='inputNickname']");
    let Notes = document.querySelectorAll("[id='textareaNotes']");

    for (il = 0; il < LangRows.length; ++il) {

        let ill = il + 1;

        var NodeName = LangRows[il];

        let LangName = Name[ill].value;
        let LangFirstName = FirstName[ill].value;
        let LangSecondName = SecondName[ill].value;
        let LangThirdName = ThirdName[ill].value;
        let LangFourthName = FourthName[ill].value;
        let LangFamilyName = FamilyName[ill].value;
        let LangTitle = Title[ill].value;
        let LangNickname = Nickname[ill].value;
        let LangNotes = Notes[ill].value;

        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);

        if (LangName !== '') {
            let Field1 = 'Name|' + LangName;
            langArgu.push(Field1);
        }
        else if (LangFirstName !== '') {
            let Field2 = 'FirstName|' + LangFirstName;
            langArgu.push(Field2);
        }
        else if (LangSecondName !== '') {
            let Field3 = 'SecondName|' + LangSecondName;
            langArgu.push(Field3);
        }
        else if (LangThirdName !== '') {
            let Field4 = 'ThirdName|' + LangThirdName;
            langArgu.push(Field4);
        }
        else if (LangFourthName !== '') {
            let Field5 = 'FourthName|' + LangFourthName;
            langArgu.push(Field5);
        }
        else if (LangFamilyName !== '') {
            let Field6 = 'FamilyName|' + LangFamilyName;
            langArgu.push(Field6);
        }
        else if (LangTitle !== '') {
            let Field7 = 'Title|' + LangTitle;
            langArgu.push(Field7);
        }
        else if (LangNickname !== '') {
            let Field8 = 'Nickname|' + LangNickname;
            langArgu.push(Field8);
        }
        else if (LangNotes !== '') {
            let Field9 = 'Notes|' + LangNotes;
            langArgu.push(Field9);
        }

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
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divReceivers", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divReceivers", "before");
            }
        });
}

//Delete
function Receivers_Delete() {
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

    let iQID = $('#inputhiddenReceivers').val();

    argument.push(iQID);//iQID  
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/ETA/Receivers.asmx/iEta_Receivers_Sp_Del";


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
                jQuery('#' + iQID + '-tr').remove();    
                $('#inputhiddenReceivers').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divReceivers", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divReceivers", "before");
            }
        });
    
}

function DeleteReciver(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    $('#inputhiddenReceivers').val(iQID);

}

//Qry
function Receivers_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
      
    $("#ReceiversLoad").removeClass(["d-none"]);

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
    let IssuerQID = jQuery('#inputhiddenIssuerQID').val();
    argument.push(IssuerQID); //IssuerQID

    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where

    let Keyword = jQuery('#inputSearch').val();
    if (Keyword !== '')
        argument.push('%'+ Keyword + '%');//Keyword
    else argument.push('');//Keyword
    argument.push('ORDER BY [CompanyName] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Receivers.asmx/iEta_Receivers_Sp_Qry";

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
                //ShowLanguage(response.d);
                ShowReciverResults(response.d);
                ShowRecivers(response.d);
                $("#ReceiversLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divReceivers", "before");
                $("#ReceiversLoad").addClass(["d-none"]);
            }
        });
    
    
}

function ShowReciverResults(result) {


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
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    
    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowRecivers(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyReceivers').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    let rep = $('#inputhiddenReps').val();
    for (c = 0; c < rows.iData.length; ++c) {       

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var CompanyName = row["CompanyName"];
        var CompanyNameAR = row["CompanyNameAR"];
        var RegistrationDate = row["RegistrationDate"];

        rowdetails += '<tr class="align-content-center" id="' + iQID +'-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-CompanyNameField">' + CompanyName + ' - ' + CompanyNameAR + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-RegistrationDateField">' + RegistrationDate + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Receivers_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Receivers_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        rowdetails += '</td>';
        rownumber++;
        rowdetails += '</tr>';               
                
    }
    $('#tbodyReceivers').append(rowdetails);     
    
}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var msg = rows.iMessager
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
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

//View
function Receivers_View(event, iQID) {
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
    argument.push(''); //iQID
    argument.push(''); //ContactQID
    argument.push(''); //IssuerQID

    let Top = '';
    argument.push(Top);//Top

    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Receivers.asmx/iEta_Receivers_Sp_Qry";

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
                    ViewReciver(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteReciver(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divReceivers", "before");
            }
        });


}

function ViewReciver(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let CompanyName = row["CompanyName"];
    let CompanyNameAR = row["CompanyNameAR"];
    let RegistrationNumber = row["RegistrationNumber"];
    let RegistrationDate = row["RegistrationDate"];
    let Type = row["Type"];
    let ActivityCode = row["ActivityCode"];
    let BranchId = row["BranchId"];
    let Country = row["Country"];
    let Governate = row["Governate"];
    let RegionCity = row["RegionCity"];
    let Street = row["Street"];
    let BuildingNumber = row["BuildingNumber"];
    let PostalCode = row["PostalCode"];
    let CurrencyCode = row["CurrencyCode"];
    let ContactQID = row["ContactQID"];
    let Stoped = row["Stoped"];
    let IssuerQID = row["IssuerQID"];

    var standardDiv = jQuery('#DataTabStandard');

    var ArgusDateTime = RegistrationDate.split(' ', 2);
    let BDate = ArgusDateTime[0];
    let BTime = ArgusDateTime[1];

    jQuery('#inputRegistrationDate').val(BDate);
    $("#inputRegistrationDate").on('dp.change', function (e) {
        $(this).val(BDate);
    });
   
    $('#inputhiddenReceivers').val(iQID);

    let EmptyLbl = 'This Field Is Empty';


    //basictab
    if (Stoped === true || Stoped === 'True')
        $("#checkboxStoped").prop("checked", true);
    else
        $("#checkboxStoped").prop("checked", false);

    standardDiv.find('#inputStreet').val(Street);
    standardDiv.find('#inputBuildingNumber').val(BuildingNumber);
    jQuery('#inputCompanyName').val(CompanyName);
    jQuery('#inputCompanyNameAR').val(CompanyNameAR);
    jQuery('#inputRegistrationNumber').val(RegistrationNumber);
    jQuery('#inputBranchId').val(BranchId);
    jQuery('#inputPostalCode').val(PostalCode);
    standardDiv.find('#inputRegionCity').val(RegionCity);

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelRepQID').text(Type);
    jQuery('#labelReligionQID').text(ActivityCode);
    jQuery('#labelContactQID').text(ContactQID);
    jQuery('#labelIssuerQID').text(IssuerQID);


    //trackingtab
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];

    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let Type = row["Type"];
    let ActivityCode = row["ActivityCode"];
    let Country = row["Country"];
    let Governate = row["Governate"];
    let CurrencyCode = row["CurrencyCode"];
    let IssuerQID = row["IssuerQID"];
    let IssuerQID_CompanyName = row["IssuerQID_CompanyName"];
    let iLangIssuerQID_CompanyName = row["iLangIssuerQID_CompanyName"];
    let ContactQID = row["ContactQID"];
    let ContactQID_Name = row["ContactQID_Name"];
    let iLangContactQID_Name = row["iLangContactQID_Name"];

    
    jQuery('#SelectType').val(Type);
    $("#SelectType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });


    if (ContactQID !== '') {

        jQuery('#selectContactQID').html('');
        jQuery('#selectContactQID').append('<option value="">Select Contects...</option>');
        jQuery('#selectContactQID').append('<option value="load">Load</option>');
        jQuery('#selectContactQID').append('<option value="' + ContactQID + '">' + ContactQID_Name + '</option>');
        jQuery('#selectContactQID').val(ContactQID);

        $("#selectContactQID").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

    }

    jQuery('#SelectCountry').val(Country);
    $("#SelectCountry").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });    

    jQuery('#SelectActivityCode').val(ActivityCode);
    $("#SelectActivityCode").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    jQuery('#SelectCurrency').val(CurrencyCode);
    $("#SelectCurrency").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

        jQuery('#SelectGovernate').val(Governate);
    $("#SelectGovernate").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReceivers", "before");
        return;
    }


    let ContactiQID = $('#inputhiddenReceivers').val();
    let ObjectName = '[iCnt].[Contacts]';

    let Name = document.querySelectorAll("[id='inputRegistrationNumber']");
    let FirstName = document.querySelectorAll("[id='inputRegistrationDate']");
    let SecondName = document.querySelectorAll("[id='inputSecondName']");
    let ThirdName = document.querySelectorAll("[id='inputThirdName']");
    let FourthName = document.querySelectorAll("[id='inputBranchId']");
    let FamilyName = document.querySelectorAll("[id='inputFamilyName']");
    let Title = document.querySelectorAll("[id='inputTitle']");
    let Nickname = document.querySelectorAll("[id='inputNickname']");
    let Notes = document.querySelectorAll("[id='textareaNotes']");

    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {
        let ill = ll + 1;
        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        let ColumnName = row["ColumnName"];
        let DataText = row["DataText"];

        if (ColumnName === 'Name')
            Name[ill].value = DataText;
        else if (ColumnName === 'FirstName')
            FirstName[ill].value = DataText;
        else if (ColumnName === 'SecondName')
            SecondName[ill].value = DataText;
        else if (ColumnName === 'ThirdName')
            ThirdName[ill].value = DataText;
        else if (ColumnName === 'FourthName')
            FourthName[ill].value = DataText;
        else if (ColumnName === 'FamilyName')
            FamilyName[ill].value = DataText;
        else if (ColumnName === 'Title')
            Title[ill].value = DataText;
        else if (ColumnName === 'Nickname')
            Nickname[ill].value = DataText;
        else if (ColumnName === 'Notes')
            Notes[ill].value = DataText;

    }


}

//Clear
function clearForm() {
    $("#checkboxStoped").prop("checked", true);

    let RegionCity = document.querySelectorAll("[id='inputRegionCity']");
    let BuildingNumber = document.querySelectorAll("[id='inputBuildingNumber']");
    let Street = document.querySelectorAll("[id='inputStreet']");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        RegionCity[il].value = "";
        BuildingNumber[il].value = "";
        Street[il].value = "";
    }

    jQuery('#inputCompanyName').val("");
    jQuery('#inputCompanyNameAR').val("");
    jQuery('#inputRegistrationNumber').val("");
    jQuery('#inputRegistrationDate').val("");
    jQuery('#inputBranchId').val("");
    jQuery('#inputPostalCode').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        langDiv.find('#inputRegionCity').val('');
        langDiv.find('#inputBuildingNumber').val('');
        langDiv.find('#inputStreet').val('');
    }

    //Contact
    //jQuery('#selectContactQID').val(null).trigger('change');

    //Issuer
    jQuery('#SelectIssuer').val($("#SelectIssuer option:first").val());
    $("#SelectIssuer").trigger('change');
    jQuery('#IssuerOption').remove();

    //Country
    jQuery('#SelectCountry').val($("#SelectCountry option:first").val());
    $("#SelectCountry").trigger('change');

    //Activity Code
    jQuery('#SelectActivityCode').val($("#SelectActivityCode option:first").val());
    $("#SelectActivityCode").trigger('change');


    //Currency
    jQuery('#SelectCurrency').val($("#SelectCurrency option:first").val());
    $("#SelectCurrency").trigger('change');

    jQuery('#SelectGovernate').val($("#SelectGovernate option:first").val());
    $("#SelectGovernate").trigger('change');

    jQuery('#SelectType').val($("#SelectType option:first").val());
    $("#SelectType").trigger('change');

    $('#inputhiddenReceivers').val('');
}

function initselect() {
    //selectContactsCommands();
    SelectActivityCodes();
    SelectCountryCodes();
    SelectCurrencyCodes();
    SelectGovernorates();
}

//init
function InitRecivers() {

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
                initIssuersCommands();        
                initselect();                
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });    

}