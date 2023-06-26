jQuery(window).ready(
    function () {
        InitContacts();        
    }    
);

//Save
function Contacts_Save() {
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

    let iQID = $('#inputhiddenContact').val();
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

    let ID = jQuery("#inputContactID").val();
    argument.push(ID);//ID   2
    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    3
    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name    4
    var FirstName = standardDiv.find('#inputFirstName').val();
    argument.push(FirstName);//FirstName   5
    var SecondName = standardDiv.find('#inputSecondName').val();
    argument.push(SecondName);//SecondName   6
    var ThirdName = standardDiv.find('#inputThirdName').val();
    argument.push(ThirdName);//ThirdName   7
    var FourthName = standardDiv.find('#inputFourthName').val();
    argument.push(FourthName);//FourthName   8
    var FamilyName = standardDiv.find('#inputFamilyName').val();
    argument.push(FamilyName);//FamilyName   9 
    var Title = standardDiv.find('#inputTitle').val();
    argument.push(Title);//Title   10
    var Nickname = standardDiv.find('#inputNickname').val();
    argument.push(Nickname);//Nickname  11

    let BirthDate = jQuery('#inputBirthDate').val();
    argument.push(BirthDate);//BirthDate    12    
   
    let BirthZoneQID = jQuery('#SelectBirthZone').val();
    argument.push(BirthZoneQID);//BirthZoneQID   13

    let PlaceOfBirth = jQuery('#inputPlaceOfBirth').val();
    argument.push(PlaceOfBirth);//PlaceOfBirth    14

    let Gender = jQuery('#SelectGender').val();    
    argument.push(Gender);//Gender    15

    let MaritalQID = jQuery('#SelectMarital').val();
    argument.push(MaritalQID);//MaritalQID    16

    let NumberOfDependents = jQuery('#inputNumberOfDependents').val();
    argument.push(NumberOfDependents);//NumberOfDependents     17

    let ReligionQID = jQuery('#SelectReligion').val();
    argument.push(ReligionQID);//ReligionQID      18

    let NationalityQID = jQuery('#SelectNationality').val();
    argument.push(NationalityQID);//NationalityQID    19     

    let MilitaryQID = jQuery('#SelectMilitary').val();
    argument.push(MilitaryQID);//MilitaryQID     20

    let SocialInsuranceNo = jQuery('#inputSocialInsuranceNo').val();
    argument.push(SocialInsuranceNo);//SocialInsuranceNo      21
    let TaxRegistrationCode = jQuery('#inputTaxRegistrationCode').val();
    argument.push(TaxRegistrationCode);//TaxRegistrationCode    22
    let TaxSalesRegistrationCode = jQuery('#inputTaxSalesRegistrationCode').val();
    argument.push(TaxSalesRegistrationCode);//TaxSalesRegistrationCode     23
    let CommercialRegisterationNO = jQuery('#inputCommercialRegisterationNO').val();
    argument.push(CommercialRegisterationNO);//CommercialRegisterationNO     24
    let CommercialRegisterationDate = jQuery('#inputCommercialRegisterationDate').val();
    argument.push(CommercialRegisterationDate);//CommercialRegisterationDate    25
    let EstablishedDate = jQuery('#inputEstablishedDate').val();
    argument.push(EstablishedDate);//EstablishedDate      26
    let SiteURL = jQuery('#inputSiteURL').val();
    argument.push(SiteURL);//SiteURL      27

    argument.push('');//LogoURL       28

    let BusinessQID = jQuery('#SelectBusiness').val();
    argument.push(BusinessQID);//BusinessQID         29

    let National = jQuery('#inputNational').val();
    argument.push(National);//National        30
    let Passport = jQuery('#inputPassport').val();
    argument.push(Passport);//Passport      31
    let DriverLicense = jQuery('#inputDriverLicense').val();
    argument.push(DriverLicense);//DriverLicense      32

    let BloodGroupQID = jQuery('#SelectBloodGroup').val();
    argument.push(BloodGroupQID);//BloodGroupQID     33    

    let JobQID = jQuery('#SelectJob').val();
    argument.push(JobQID);//JobQID     34

    let SecondNationalityQID = jQuery('#SelectSecondNationality').val();
    argument.push(SecondNationalityQID);//SecondNationalityQID     35

    let ZoneQID = jQuery('#SelectZones').val();
    argument.push(ZoneQID);//ZoneQID     36

    let ClassQID = jQuery('#SelectClass').val();
    argument.push(ClassQID);//ClassQID    37

    let CategoryQID = jQuery('#SelectCategory').val();
    argument.push(CategoryQID);//CategoryQID     38

    let DivisionQID = jQuery('#SelectDivision').val();
    argument.push(DivisionQID);//DivisionQID     39

    let SectorQID = jQuery('#SelectSector').val();
    argument.push(SectorQID);//SectorQID     40

    let SectionQID = jQuery('#SelectSection').val();
    argument.push(SectionQID);//SectionQID     41

    let GroupQID = jQuery('#SelectGroup').val();
    argument.push(GroupQID);//GroupQID    42

    let TemplateQID = jQuery('#SelectTemplate').val();
    argument.push(TemplateQID);//TemplateQID    43

    RepQID = $('#inputhiddenReps').val();
    argument.push(RepQID);//RepQID     44
    

    argument.push('');//ImageURL    45

    let Active = '';
    if ($("#checkboxActiveContact").is(':checked'))
        Active = true;
    else
        Active = false;
    argument.push(Active);//Active    46

    let iInUserName = jQuery('#inputUserName').val();
    argument.push(iInUserName);//iInUserName     47

    var Notes = standardDiv.find('#textareaNotes').val();
    argument.push(Notes);//Notes     48

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Upd";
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
                if (iQID === '') ShowNewContacts(response.d);
                else UpdateContactRow(response.d);
                saveTableLocalizations(response.d);
                clearForm();    
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContacts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContacts", "before");
            }
        });
}

function ShowNewContacts(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var ContactID = row["ID"];
        var ContactName = row["Name"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + ContactName + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Contacts_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Contacts_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        newrowdetails += '<td class="text-center">';
        newrowdetails += '<a class="btn btn-dark waves-effect waves-light btn-sm btn-circle m-2"  href="/Contact/Contact-Details/' + iQID + '" target="_blank"><i class="fas fa-address-book"></i></a>';
        newrowdetails += '</td>';
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }
    
    $('#tbodyContact').prepend(newrowdetails);

}

function UpdateContactRow(result) {
    
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "before");
        return;
    }

    var row = rows.iData[0];
    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var ContactID = row["ID"];
    var ContactName = row["Name"];

    $('#inputhiddenContact').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(ContactName);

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

    var iQID = $('#inputhiddenContact').val();


    var langArgu = [];

    let ObjectName = '[iCnt].[Contacts]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    let Name = document.querySelectorAll("[id='inputName']");
    let FirstName = document.querySelectorAll("[id='inputFirstName']");
    let SecondName = document.querySelectorAll("[id='inputSecondName']");
    let ThirdName = document.querySelectorAll("[id='inputThirdName']");
    let FourthName = document.querySelectorAll("[id='inputFourthName']");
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
                AlertDissmissalText(message.iMessage, message.iClass, "#divContacts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContacts", "before");
            }
        });
}

//Delete
function Contacts_Delete() {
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

    let iQID = $('#inputhiddenContact').val();

    argument.push(iQID);//iQID  
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Del";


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
                $('#inputhiddenContact').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContacts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContacts", "before");
            }
        });
    
}

function DeleteContact(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    $('#inputhiddenContact').val(iQID);

}

//Qry
function Contacts_Qry(event, argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
      
    $("#ContactLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    if (event === 'RepCick') {
        $('#inputhiddenReps').val(argu);        
    }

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

    let RepQID = '';
    //
    if (argu !== '')
        RepQID = argu;
    else
        RepQID = $('#inputhiddenReps').val();

    argument.push(RepQID);//RepQID

    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    //argument.push('');//Top

    let searchBy = $('#inputhiddenSearchBy').val();
    let where = '';
    let searchbyinput = $('#inputSearch').val();
    if (searchBy !== null || searchBy !== 'undefined') {
        if (searchBy === 'by iUID')
            where = ' [iUID] like \'' + searchbyinput + '\' ';
        else if (searchBy === 'by Name')
            where = ' [Name] like \'%' + searchbyinput + '%\' ';
    }

    if (where !== '')
        argument.push(where);
    else
        argument.push('');//Where

    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword + '%');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order
    argument.push('');//iAccountQID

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
                if (event === 'load') {
                    ShowLanguage(response.d);
                    ShowReps(response.d);
                }
                ShowContactResults(response.d);
                ShowContacts(response.d);
                $("#ContactLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContacts", "before");
            }
        });
    
    
}

function SearchBy(argu) {
    if (argu === 'ByiUID') {
        $('#inputhiddenSearchBy').val('by iUID');
    }
    else if (argu === 'ByName') {
        $('#inputhiddenSearchBy').val('by Name');
    }
}

function ShowContactResults(result) {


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
        AlertDissmissalText(msg, cls, "#divContacts", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    
    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowReps(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;
    var Rep = jQuery('#btnRep').html();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divForm", "before");
        return;
    }

    let aa = '';


    for (iacc = 0; iacc < rows.iDataReps.length; ++iacc) {


        var reprow = rows.iDataReps[iacc];
        var iQIDrep = reprow["iQID"];
        var iUIDrep = reprow["iUID"];
        var Namerep = reprow["Name"];
        var RepFlag = reprow["RepFlag"];

        let rep = $('#inputhiddenReps').val();

        if (rep === '')
            $('#inputhiddenReps').val(iQIDrep);

        var repData = '';

        repData = Rep.replace('<!--iUIDrep-->', iUIDrep);
        repData = repData.replace('<!--iQIDrep-->', iQIDrep);
        repData = repData.replace('<!--Namerep-->', Namerep);
        if (RepFlag === 0 || RepFlag === '0')
            repData = repData.replace('[RepFunctions]', "ShowEmployeesInputs();");
        else if (RepFlag === 1 || RepFlag === '1')
            repData = repData.replace('[RepFunctions]', "ShowCustomerInputs();");
        aa = aa + repData;

    }
    jQuery('#btnRep').html(aa);
    jQuery('#labelRepQID').text($('#inputhiddenReps').val());


    $("#btnRep>button").eq(0).addClass(["focus"]);
    $("#btnRep>button").eq(0).click();
}

function ShowContacts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    let rep = $('#inputhiddenReps').val();
    for (c = 0; c < rows.iData.length; ++c) {       

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var ContactID = row["ID"];
        var ContactName = row["Name"];
        var RepQID = row["RepQID"];

        if (rep !== RepQID)
            continue;

        rowdetails += '<tr class="align-content-center" id="' + iQID +'-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID +'-NameField">' + ContactName + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Contacts_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Contacts_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        rowdetails += '</td>';
        rowdetails += '<td class="text-center">';
        rowdetails += '<a class="btn btn-dark waves-effect waves-light btn-sm btn-circle m-2"  href="/Contact/Contact-Details/' + iQID + '" target="_blank"><i class="fas fa-address-book"></i></a>';
        rowdetails += '</td>';
        rownumber++;
        rowdetails += '</tr>';               
                
    }
    $('#tbodyContact').append(rowdetails);     
    
}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "before");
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
function Contacts_View(event, iQID) {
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
    RepQID = $('#inputhiddenReps').val();
    argument.push(RepQID);//RepQID

    let Top = 'Top 1';
    argument.push(Top);//Top

    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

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
                if (event === 'ViewCick') {
                    ViewContact(response.d);
                    ViewSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContacts", "before");
            }
        });


}

function ViewContact(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    var ContactID = row["ID"];
    var iUID = row["iUID"];
    var ContactName = row["Name"];
    var FirstName = row["FirstName"];
    var SecondName = row["SecondName"];
    var ThirdName = row["ThirdName"];
    var FourthName = row["FourthName"];
    var FamilyName = row["FamilyName"];
    var Title = row["Title"];
    var FullName = row["FullName"];
    var Nickname = row["Nickname"];
    var BirthDate = row["BirthDate"];
    var BirthZoneQID = row["BirthZoneQID"];
    var PlaceOfBirth = row["PlaceOfBirth"];
    var Gender = row["Gender"];
    var MaritalQID = row["MaritalQID"];
    var NumberOfDependents = row["NumberOfDependents"];
    var ReligionQID = row["ReligionQID"];
    var NationalityQID = row["NationalityQID"];
    var MilitaryQID = row["MilitaryQID"];
    var SocialInsuranceNo = row["SocialInsuranceNo"];
    var TaxRegistrationCode = row["TaxRegistrationCode"];
    var TaxSalesRegistrationCode = row["TaxSalesRegistrationCode"];
    var CommercialRegisterationNO = row["CommercialRegisterationNO"];
    var CommercialRegisterationDate = row["CommercialRegisterationDate"];
    var EstablishedDate = row["EstablishedDate"];
    var SiteURL = row["SiteURL"];
    var LogoURL = row["LogoURL"];
    var BusinessQID = row["BusinessQID"];
    var National = row["National"];
    var Passport = row["Passport"];
    var DriverLicense = row["DriverLicense"];
    var BloodGroupQID = row["BloodGroupQID"];
    var JobQID = row["JobQID"];
    var SecondNationalityQID = row["SecondNationalityQID"];
    var ZoneQID = row["ZoneQID"];
    var ClassQID = row["ClassQID"];
    var CategoryQID = row["CategoryQID"];
    var DivisionQID = row["DivisionQID"];
    var SectorQID = row["SectorQID"];
    var SectionQID = row["SectionQID"];
    var GroupQID = row["GroupQID"];
    var TemplateQID = row["TemplateQID"];
    var RepQID = row["RepQID"];
    var ImageURL = row["ImageURL"];
    var Active = row["Active"];
    var iInUserName = row["UserName"];
    var Notes = row["Notes"];
    var iAccountQID = row["iAccountQID"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    var ArgusDateTime = BirthDate.split(' ', 2);
    let BDate = ArgusDateTime[0];
    let BTime = ArgusDateTime[1];

    jQuery('#inputBirthDate').val(BDate);
    $("#inputBirthDate").on('dp.change', function (e) {
        $(this).val(BDate);
    });
   

    //$('#inputhiddenContact').val('');

    $('#inputhiddenContact').val(iQID);
    $('#inputhiddenReps').val(RepQID);

    var standardDiv = jQuery('#DataTabStandard');

    let EmptyLbl = 'This Field Is Empty';


    //basictab
    if (Active === true || Active === 'True')
        $("#checkboxActiveContact").prop("checked", true);
    else
        $("#checkboxActiveContact").prop("checked", false);
    standardDiv.find('#textareaNotes').val(Notes);
    jQuery('#inputContactID').val(ContactID);
    jQuery('#inputiUID').val(iUID);
    standardDiv.find('#inputName').val(ContactName);
    standardDiv.find('#inputFirstName').val(FirstName);
    standardDiv.find('#inputSecondName').val(SecondName);
    standardDiv.find('#inputThirdName').val(ThirdName);
    standardDiv.find('#inputFourthName').val(FourthName);
    standardDiv.find('#inputFamilyName').val(FamilyName);
    standardDiv.find('#inputTitle').val(Title);
    standardDiv.find('#inputNickname').val(Nickname);

    //jQuery('#datepicker-autoclose').datepicker({
    //    autoclose: true,
    //    todayHighlight: true
    //});

    //identitytab
    jQuery('#inputUserName').val(iInUserName);
    //$("#inputBirthDate").val(BirthDate);
    //$("#inputBirthDate").on('dp.change', function (e) {
    //    $(this).val(Date);
    //});
  
    jQuery('#inputPlaceOfBirth').val(PlaceOfBirth);    
    
    jQuery('#inputNumberOfDependents').val(NumberOfDependents);
    jQuery('#inputSocialInsuranceNo').val(SocialInsuranceNo);
    jQuery('#inputTaxRegistrationCode').val(TaxRegistrationCode);
    jQuery('#inputTaxSalesRegistrationCode').val(TaxSalesRegistrationCode);
    jQuery('#inputCommercialRegisterationNO').val(CommercialRegisterationNO);
    jQuery('#inputCommercialRegisterationDate').val(CommercialRegisterationDate);
    $("#inputCommercialRegisterationDate").on('dp.change', function (e) {
        $(this).val(CommercialRegisterationDate);
    });
    jQuery('#inputEstablishedDate').val(EstablishedDate);
    $("#inputEstablishedDate").on('dp.change', function (e) {
        $(this).val(EstablishedDate);
    });
    jQuery('#inputNational').val(National);
    jQuery('#inputPassport').val(Passport);
    jQuery('#inputDriverLicense').val(DriverLicense);

    //linkstab
    jQuery('#inputSiteURL').val(SiteURL);
    //ImageURL
    //LogoURL

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelRepQID').text(RepQID);
    jQuery('#labelReligionQID').text(ReligionQID);
    jQuery('#labelNationalityQID').text(NationalityQID);
    jQuery('#labelMilitaryQID').text(MilitaryQID);
    jQuery('#labelBloodGroupQID').text(BloodGroupQID);
    jQuery('#labelBirthZoneQID').text(BirthZoneQID);
    jQuery('#labelJobQID').text(JobQID);
    jQuery('#labelSecondNationalityQID').text(SecondNationalityQID);
    jQuery('#labelMaritalQID').text(MaritalQID);

            
    jQuery('#SelectZones').val(ZoneQID);       
    jQuery('#labelZoneQID').text(ZoneQID);

    jQuery('#labelClassQID').text(ClassQID);
    jQuery('#labelCategoryQID').text(CategoryQID);
    jQuery('#labelDivisionQID').text(DivisionQID);
    jQuery('#labelSectorQID').text(SectorQID);
    jQuery('#labelSectionQID').text(SectionQID);
    jQuery('#labelGroupQID').text(GroupQID);
    jQuery('#labelTemplateQID').text(TemplateQID);
    jQuery('#labelBusinessQID').text(BusinessQID);

    if (ReligionQID === '')
        jQuery('#labelReligionQID').text(EmptyLbl);
    if (NationalityQID === '')
        jQuery('#labelNationalityQID').text(EmptyLbl);
    if (MilitaryQID === '')
        jQuery('#labelMilitaryQID').text(EmptyLbl);
    if (BloodGroupQID === '')
        jQuery('#labelBloodGroupQID').text(EmptyLbl);
    if (BirthZoneQID === '')
        jQuery('#labelBirthZoneQID').text(EmptyLbl);
    if (JobQID === '')
        jQuery('#labelJobQID').text(EmptyLbl);
    if (SecondNationalityQID === '')
        jQuery('#labelSecondNationalityQID').text(EmptyLbl);
    if (MaritalQID === '')
        jQuery('#labelMaritalQID').text(EmptyLbl);
    if (ZoneQID === '')
        jQuery('#labelZoneQID').text(EmptyLbl);
    if (ClassQID === '')
        jQuery('#labelClassQID').text(EmptyLbl);
    if (CategoryQID === '')
        jQuery('#labelCategoryQID').text(EmptyLbl);
    if (DivisionQID === '')
        jQuery('#labelDivisionQID').text(EmptyLbl);
    if (SectorQID === '')
        jQuery('#labelSectorQID').text(EmptyLbl);
    if (TemplateQID === '')
        jQuery('#labelTemplateQID').text(EmptyLbl);
    if (SectionQID === '')
        jQuery('#labelSectionQID').text(EmptyLbl);
    if (GroupQID === '')
        jQuery('#labelGroupQID').text(EmptyLbl);
    if (BusinessQID === '')
        jQuery('#labelBusinessQID').text(EmptyLbl);


    //trackingtab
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

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var BirthZoneQID = row["BirthZoneQID"];
    var MaritalQID = row["MaritalQID"];
    var ReligionQID = row["ReligionQID"];
    var NationalityQID = row["NationalityQID"];
    var MilitaryQID = row["MilitaryQID"];
    var BusinessQID = row["BusinessQID"];
    var BloodGroupQID = row["BloodGroupQID"];
    var JobQID = row["JobQID"];
    var Gender = row["Gender"];
    var SecondNationalityQID = row["SecondNationalityQID"];
    var ZoneQID = row["ZoneQID"];
    var ClassQID = row["ClassQID"];
    var CategoryQID = row["CategoryQID"];
    var DivisionQID = row["DivisionQID"];
    var SectorQID = row["SectorQID"];
    var SectionQID = row["SectionQID"];
    var GroupQID = row["GroupQID"];
    var TemplateQID = row["TemplateQID"];

    var MilitaryQID_Name = row["MilitaryQID_Name"];
    var MaritalQID_Name = row["MaritalQID_Name"];
    var ReligionQID_Name = row["ReligionQID_Name"];
    var BusinessQID_Name = row["BusinessQID_Name"];
    var BloodGroupQID_Name = row["BloodGroupQID_Name"];
    var JobQID_Name = row["JobQID_Name"];
    var ClassQID_Name = row["ClassQID_Name"];
    var CategoryQID_CategoryName = row["CategoryQID_CategoryName"];
    var DivisionQID_Name = row["DivisionQID_Name"];
    var SectorQID_Name = row["SectorQID_Name"];
    var SectionQID_Name = row["SectionQID_Name"];
    var GroupQID_Name = row["GroupQID_Name"];
    var TemplateQID_Name = row["TemplateQID_Name"];
    var BirthZoneQID_Name = row["BirthZoneQID_Name"];
    var ZoneQID_Name = row["ZoneQID_Name"];
    var NationalityQID_Name = row["NationalityQID_Name"];
    var SecondNationalityQID_Name = row["SecondNationalityQID_Name"];

    // Classification Tab select Commands
    //------------------------Employee 

    
    jQuery('#SelectGender').val(Gender);
    $("#SelectGender").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    
    //if (BirthZoneQID!== '') { 
    //let birthzoneoption = '<optgroup id="optgroupBirthZoneOptions" label="Selected Zone">\n';
    //birthzoneoption += '<option value="' + BirthZoneQID + '">' + BirthZoneQID_Name + '</option>\n';
    //birthzoneoption += '</optgroup>';
    //jQuery('#SelectBirthZone').prepend(birthzoneoption);
    //jQuery('#SelectBirthZone').val(BirthZoneQID);
    //$("#SelectBirthZone").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}


    let birthzoneoption = '<option id="selectedbirthZoneoption" value="' + BirthZoneQID + '"  disapled>' + BirthZoneQID_Name + '</option>\n';
    jQuery('#SelectBirthZone').append(birthzoneoption);
    jQuery('#SelectBirthZone').val(BirthZoneQID);
    $("#SelectBirthZone").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (MaritalQID!== '') { 
    //let maritaloption = '<optgroup id="optgroupMaritalOptions" label="Selected Marital">\n';
    //maritaloption += '<option value="' + MaritalQID + '">' + MaritalQID_Name + '</option>\n';
    //maritaloption += '</optgroup>';
    //jQuery('#SelectMarital').prepend(maritaloption);
    //jQuery('#SelectMarital').val(MaritalQID);
    //$("#SelectMarital").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}


    let maritaloption = '<option id="selectedmaritaloption" value="' + MaritalQID + '"  disapled>' + MaritalQID_Name + '</option>\n';
    jQuery('#SelectMarital').append(maritaloption);
    jQuery('#SelectMarital').val(MaritalQID);
    $("#SelectMarital").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    
    //if (MilitaryQID !== '') { 
    //let militaryoption = '<optgroup id="optgroupMilitaryOptions" label="Selected Military">\n';
    //militaryoption += '<option value="' + MilitaryQID + '">' + MilitaryQID_Name + '</option>\n';
    //militaryoption += '</optgroup>';
    //jQuery('#SelectMilitary').prepend(militaryoption);
    //jQuery('#SelectMilitary').val(MilitaryQID);
    //$("#SelectMilitary").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let militaryoption = '<option id="selectedmilitaryoption" value="' + MilitaryQID + '"  disapled>' + MilitaryQID_Name + '</option>\n';
    jQuery('#SelectMilitary').append(militaryoption);
    jQuery('#SelectMilitary').val(MilitaryQID);
    $("#SelectMilitary").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });


    

    //if (ReligionQID !== '') { 
    //let religionoption = '<optgroup id="optgroupReligionOptions" label="Selected Religion">\n';
    //religionoption += '<option value="' + ReligionQID + '">' + ReligionQID_Name + '</option>\n';
    //religionoption += '</optgroup>';
    //jQuery('#SelectReligion').prepend(religionoption);
    //jQuery('#SelectReligion').val(ReligionQID);
    //$("#SelectReligion").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});
    //}

    let religionoption = '<option id="selectedreligionoption" value="' + ReligionQID + '"  disapled>' + ReligionQID_Name + '</option>\n';
    jQuery('#SelectReligion').append(religionoption);
    jQuery('#SelectReligion').val(ReligionQID);
    $("#SelectReligion").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (JobQID !== '') { 
    //let joboption = '<optgroup id="optgroupjoboptions" label="Selected Job">\n';
    //joboption += '<option value="' + JobQID + '">' + JobQID_Name + '</option>\n';
    //joboption += '</optgroup>';
    //jQuery('#SelectJob').prepend(joboption);
    //jQuery('#SelectJob').val(JobQID);
    //$("#SelectJob").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let joboption = '<option id="selectedjoboption" value="' + JobQID + '"  disapled>' + JobQID_Name + '</option>\n';
    jQuery('#SelectJob').append(joboption);
    jQuery('#SelectJob').val(JobQID);
    $("#SelectJob").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (BloodGroupQID!== '') { 
    //let bloodGroupoption = '<optgroup id="optgroupBloodGroupOptions" label="Selected Blood Group">\n';
    //bloodGroupoption += '<option value="' + BloodGroupQID + '">' + BloodGroupQID_Name + '</option>\n';
    //bloodGroupoption += '</optgroup>';
    //jQuery('#SelectBloodGroup').prepend(bloodGroupoption);
    //jQuery('#SelectBloodGroup').val(BloodGroupQID);
    //$("#SelectBloodGroup").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let bloodGroupoption = '<option id="selectedbloodGroupoption" value="' + BloodGroupQID + '"  disapled>' + BloodGroupQID_Name + '</option>\n';
    jQuery('#SelectBloodGroup').append(bloodGroupoption);
    jQuery('#SelectBloodGroup').val(BloodGroupQID);
    $("#SelectBloodGroup").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //----------------------------Customer
    //if (BusinessQID !== '') { 
    //let businessoption = '<optgroup id="optgroupBusinessOptions" label="Selected Business">\n';
    //businessoption += '<option value="' + BusinessQID + '">' + BusinessQID_Name + '</option>\n';
    //businessoption += '</optgroup>';
    //jQuery('#SelectBusiness').prepend(businessoption);
    //jQuery('#SelectBusiness').val(BusinessQID);
    //$("#SelectBusiness").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let businessoption = '<option id="selectedbusinessoption" value="' + BusinessQID + '"  disapled>' + BusinessQID_Name + '</option>\n';
    jQuery('#SelectBusiness').append(businessoption);
    jQuery('#SelectBusiness').val(BusinessQID);
    $("#SelectBusiness").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //------------------------All
    //if (TemplateQID !== '') { 
    //let templateoption = '<optgroup id="optgroupTemplateOptions" label="Selected Template">\n';
    //templateoption += '<option value="' + TemplateQID + '">' + TemplateQID_Name + '</option>\n';
    //templateoption += '</optgroup>';
    //jQuery('#SelectTemplate').prepend(templateoption);
    //jQuery('#SelectTemplate').val(TemplateQID);
    //$("#SelectTemplate").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let templateoption = '<option id="selectedtemplateoption" value="' + TemplateQID + '"  disapled>' + TemplateQID_Name + '</option>\n';
    jQuery('#SelectTemplate').append(templateoption);
    jQuery('#SelectTemplate').val(TemplateQID);
    $("#SelectTemplate").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (GroupQID !== '') {
    //let groupoption = '<optgroup id="optgroupGroupOptions" label="Selected Group">\n';
    //groupoption += '<option value="' + GroupQID + '">' + GroupQID_Name + '</option>\n';
    //groupoption += '</optgroup>';
    //jQuery('#SelectGroup').prepend(groupoption);
    //jQuery('#SelectGroup').val(GroupQID);
    //$("#SelectGroup").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let groupoption = '<option id="selectedgroupption" value="' + GroupQID + '"  disapled>' + GroupQID_Name + '</option>\n';
    jQuery('#SelectGroup').append(groupoption);
    jQuery('#SelectGroup').val(GroupQID);
    $("#SelectGroup").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (SectionQID !== '') {  
    //let sectionoption = '<optgroup id="optgroupSectionOptions" label="Selected Section">\n';
    //sectionoption += '<option value="' + SectionQID + '">' + SectionQID_Name + '</option>\n';
    //sectionoption += '</optgroup>';
    //jQuery('#SelectSection').prepend(sectionoption);
    //jQuery('#SelectSection').val(SectionQID);
    //$("#SelectSection").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let sectionoption = '<option id="selectedsectionoption" value="' + SectionQID + '"  disapled>' + SectionQID_Name + '</option>\n';
    jQuery('#SelectSection').append(sectionoption);
    jQuery('#SelectSection').val(SectionQID);
    $("#SelectSection").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (SectorQID !== '') { 
    //let sectoroption = '<optgroup id="optgroupSectorOptions" label="Selected Sector">\n';
    //sectoroption += '<option value="' + SectorQID + '">' + SectorQID_Name + '</option>\n';
    //sectoroption += '</optgroup>';
    //jQuery('#SelectSector').prepend(sectoroption);
    //jQuery('#SelectSector').val(SectorQID);
    //$("#SelectSector").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let sectoroption = '<option id="selectedsectoroption" value="' + SectorQID + '"  disapled>' + SectorQID_Name + '</option>\n';
    jQuery('#SelectSector').append(sectoroption);
    jQuery('#SelectSector').val(SectorQID);
    $("#SelectSector").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (DivisionQID !== '') {
    //let divisionoption = '<optgroup id="optgroupDivisionOptions" label="Selected Division">\n';
    //divisionoption += '<option value="' + DivisionQID + '">' + DivisionQID_Name + '</option>\n';
    //divisionoption += '</optgroup>';
    //jQuery('#SelectDivision').prepend(divisionoption);
    //jQuery('#SelectDivision').val(DivisionQID);
    //$("#SelectDivision").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let divisionoption = '<option id="selecteddivisionoption" value="' + DivisionQID + '"  disapled>' + DivisionQID_Name + '</option>\n';
    jQuery('#SelectDivision').append(divisionoption);
    jQuery('#SelectDivision').val(DivisionQID);
    $("#SelectDivision").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (CategoryQID !== '') { 
    //let categoryoption = '<optgroup id="optgroupcategoryoptions" label="Selected Category">\n';
    //    categoryoption += '<option value="' + CategoryQID + '">' + CategoryQID_CategoryName + '</option>\n';
    //categoryoption += '</optgroup>';
    //jQuery('#SelectCategory').prepend(categoryoption);
    //jQuery('#SelectCategory').val(CategoryQID);
    //$("#SelectCategory").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let categoryoption = '<option id="selectedcategoryoption" value="' + CategoryQID + '"  disapled>' + CategoryQID_CategoryName + '</option>\n';
    jQuery('#SelectCategory').append(categoryoption);
    jQuery('#SelectCategory').val(CategoryQID);
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (ClassQID!== '') { 
    //    let classificationoption = '<optgroup id="optgroupClassOptions" label="Selected Classification">\n';
    //classificationoption += '<option value="' + ClassQID + '">' + ClassQID_Name + '</option>\n';
    //classificationoption += '</optgroup>';
    //jQuery('#SelectClass').prepend(classificationoption);
    //jQuery('#SelectClass').val(ClassQID);
    //$("#SelectClass").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let classificationoption = '<option id="selectedclassoption" value="' + ClassQID + '"  disapled>' + ClassQID_Name + '</option>\n';
    jQuery('#SelectClass').append(classificationoption);
    jQuery('#SelectClass').val(ClassQID);
    $("#SelectClass").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    // Location Tab select Commands
    //if (ZoneQID!== '') { 
    //let zoneoption = '<optgroup id="optgroupBirthZoneOptions" label="Selected Zone">\n';
    //zoneoption += '<option id="#selectedCntZone" value="' + ZoneQID + '">' + ZoneQID_Name + '</option>\n';
    //zoneoption += '</optgroup>';    
    //jQuery('#SelectZones').prepend(zoneoption);    
    //jQuery('#SelectZones').val(ZoneQID);
    //$("#SelectZones").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let zoneoption = '<option id="selectedzoneoption" value="' + ZoneQID + '"  disapled>' + ZoneQID_Name + '</option>\n';
    jQuery('#SelectZones').append(zoneoption);
    jQuery('#SelectZones').val(ZoneQID);
    $("#SelectZones").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (NationalityQID !== '') { 
    //let nationalityoption = '<optgroup id="optgroupNationalityOptions" label="Selected Nationality">\n';
    //nationalityoption += '<option value="' + NationalityQID + '">' + NationalityQID_Name + '</option>\n';
    //nationalityoption += '</optgroup>';
    //jQuery('#SelectNationality').prepend(nationalityoption);
    //jQuery('#SelectNationality').val(NationalityQID);
    //$("#SelectNationality").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let nationalityoption = '<option id="selectednationalityoption" value="' + NationalityQID + '"  disapled>' + NationalityQID_Name + '</option>\n';
    jQuery('#SelectNationality').append(nationalityoption);
    jQuery('#SelectNationality').val(NationalityQID);
    $("#SelectNationality").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //if (SecondNationalityQID !== '') {
    //let secondnationalityoption = '<optgroup id="optgroupSecondNationalityOptions" label="Selected Nationality">\n';
    //secondnationalityoption += '<option value="' + SecondNationalityQID + '">' + SecondNationalityQID_Name + '</option>\n';
    //secondnationalityoption += '</optgroup>';
    //jQuery('#SelectSecondNationality').prepend(secondnationalityoption);
    //jQuery('#SelectSecondNationality').val(SecondNationalityQID);
    //$("#SelectSecondNationality").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //    });
    //}

    let secondnationalityoption = '<option id="selectedsecondNationalityoptiopn" value="' + SecondNationalityQID + '"  disapled>' + SecondNationalityQID_Name + '</option>\n';
    jQuery('#SelectSecondNationality').append(secondnationalityoption);
    jQuery('#SelectSecondNationality').val(SecondNationalityQID);
    $("#SelectSecondNationality").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "before");
        return;
    }


    let ContactiQID = $('#inputhiddenContact').val();
    let ObjectName = '[iCnt].[Contacts]';

    let Name = document.querySelectorAll("[id='inputName']");
    let FirstName = document.querySelectorAll("[id='inputFirstName']");
    let SecondName = document.querySelectorAll("[id='inputSecondName']");
    let ThirdName = document.querySelectorAll("[id='inputThirdName']");
    let FourthName = document.querySelectorAll("[id='inputFourthName']");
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

//Show-Hide inputs
function ShowEmployeesInputs() {
    $("#btnRep>button").eq(0).removeClass(["focus"]);
    $("#DataTabStandard #EmployeesBasicsinputs").removeClass(["d-none"]);
    $("#ar-egDataTab #EmployeesBasicsinputs").removeClass(["d-none"]);
    $("#en-usDataTab #EmployeesBasicsinputs").removeClass(["d-none"]);
    $("#fr-frDataTab #EmployeesBasicsinputs").removeClass(["d-none"]);

    $("#EmployeesIdentityinputs").removeClass(["d-none"]);
    $("#Employeeslinksinputs").removeClass(["d-none"]);
    $("#EmployeesClassinputs").removeClass(["d-none"]);
    $("#EmployeesSystemlabels").removeClass(["d-none"]);

    $("#CustomerIdentityinputs").addClass(["d-none"]);
    $("#CustomerLinksinputs").addClass(["d-none"]);
    $("#CustomerClassinputs").addClass(["d-none"]);
    $("#CustomerSystemlabels").addClass(["d-none"]);
}

function ShowCustomerInputs() {
    $("#EmployeesBasicsinputs").addClass(["d-none"]);
    $("#ar-egDataTab #EmployeesBasicsinputs").addClass(["d-none"]);
    $("#en-usDataTab #EmployeesBasicsinputs").addClass(["d-none"]);
    $("#fr-frDataTab #EmployeesBasicsinputs").addClass(["d-none"]);

    $("#EmployeesIdentityinputs").addClass(["d-none"]);
    $("#Employeeslinksinputs").addClass(["d-none"]);
    $("#EmployeesClassinputs").addClass(["d-none"]);
    $("#EmployeesSystemlabels").addClass(["d-none"]);


    $("#CustomerIdentityinputs").removeClass(["d-none"]);
    $("#CustomerLinksinputs").removeClass(["d-none"]);
    $("#CustomerClassinputs").removeClass(["d-none"]);
    $("#CustomerSystemlabels").removeClass(["d-none"]);
}


//Clear
function clearForm() {
    
    $("#checkboxActiveContact").prop("checked", true);
    //var basicDataDiv = jQuery('#basictab');
    jQuery('#inputContactID').val("");
    jQuery('#inputiUID').val("");
    jQuery('#SelectGender').val("o").trigger('change');
    //$("#genderLbl").removeClass(["d-none"]);


    let Name = document.querySelectorAll("[id='inputName']");
    let FirstName = document.querySelectorAll("[id='inputFirstName']");
    let SecondName = document.querySelectorAll("[id='inputSecondName']");
    let ThirdName = document.querySelectorAll("[id='inputThirdName']");
    let FourthName = document.querySelectorAll("[id='inputFourthName']");
    let FamilyName = document.querySelectorAll("[id='inputFamilyName']");
    let Title = document.querySelectorAll("[id='inputTitle']");
    let Nickname = document.querySelectorAll("[id='inputNickname']");
    let Notes = document.querySelectorAll("[id='textareaNotes']");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        Name[il].value = "";
        FirstName[il].value = "";
        SecondName[il].value = "";
        ThirdName[il].value = "";
        FourthName[il].value = "";
        FamilyName[il].value = "";
        Title[il].value = "";
        Nickname[il].value = "";
        Notes[il].value = "";
    }

    //var identityDataDiv = jQuery('#identitytab');
    jQuery('#inputBirthDate').val("");
    jQuery('#inputPlaceOfBirth').val("");
    jQuery('#inputNumberOfDependents').val(0);
    jQuery('#inputSocialInsuranceNo').val("");
    jQuery('#inputNational').val("");
    jQuery('#inputTaxRegistrationCode').val("");
    jQuery('#inputTaxSalesRegistrationCode').val("");
    jQuery('#inputCommercialRegisterationNO').val("");
    jQuery('#inputCommercialRegisterationDate').val("");
    jQuery('#inputEstablishedDate').val("");
    jQuery('#inputSiteURL').val("");
    jQuery('#inputPassport').val("");
    jQuery('#inputDriverLicense').val("");
    jQuery('#inputUserName').val("");


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        langDiv.find('#inputName').val('');
        langDiv.find('#inputFirstName').val('');
        langDiv.find('#inputSecondName').val('');
        langDiv.find('#inputThirdName').val('');
        langDiv.find('#inputFourthName').val('');
        langDiv.find('#inputFamilyName').val('');
        langDiv.find('#inputTitle').val('');
        langDiv.find('#inputNickname').val('');
        langDiv.find('#textareaNotes').val('');
    }

    jQuery('#SelectMilitary').val($("#SelectMilitary option:first").val());
    $("#SelectMilitary").trigger('change');
    jQuery('#selectedmilitaryoption').remove();

    //jQuery('#SelectMilitary').val('').trigger('change');   

    jQuery('#SelectMarital').val($("#SelectMarital option:first").val());
    $("#SelectMarital").trigger('change');
    jQuery('#selectedmaritaloption').remove();

    //jQuery('#SelectMarital').val('').trigger('change');   

    jQuery('#SelectReligion').val($("#SelectReligion option:first").val());
    $("#SelectReligion").trigger('change');
    jQuery('#selectedreligionoption').remove();


    //jQuery('#SelectReligion').val('').trigger('change');   

    jQuery('#SelectBirthZone').val($("#SelectBirthZone option:first").val());
    $("#SelectBirthZone").trigger('change');
    jQuery('#selectedbirthZoneoption').remove();

    //jQuery('#SelectBirthZone').val('').trigger('change'); 

    jQuery('#SelectJob').val($("#SelectJob option:first").val());
    $("#SelectJob").trigger('change');
    jQuery('#selectedjoboption').remove();


    //jQuery('#SelectJob').val('').trigger('change'); 

    jQuery('#SelectBloodGroup').val($("#SelectBloodGroup option:first").val());
    $("#SelectBloodGroup").trigger('change');
    jQuery('#selectedbloodGroupoption').remove();


    //jQuery('#SelectBloodGroup').val('').trigger('change'); 

    jQuery('#SelectBusiness').val($("#SelectBusiness option:first").val());
    $("#SelectBusiness").trigger('change');
    jQuery('#selectedbusinessoption').remove();

    //jQuery('#SelectBusiness').val('').trigger('change'); 

    jQuery('#SelectTemplate').val($("#SelectTemplate option:first").val());
    $("#SelectTemplate").trigger('change');
    jQuery('#selectedtemplateoption').remove();

    //jQuery('#SelectTemplate').val('').trigger('change'); 

    jQuery('#SelectGroup').val($("#SelectGroup option:first").val());
    $("#SelectGroup").trigger('change');
    jQuery('#selectedgroupption').remove();

    //jQuery('#SelectGroup').val('').trigger('change'); 

    jQuery('#SelectSection').val($("#SelectSection option:first").val());
    $("#SelectSection").trigger('change');
    jQuery('#selectedsectionoption').remove();

    //jQuery('#SelectSection').val('').trigger('change'); 

    jQuery('#SelectSector').val($("#SelectSector option:first").val());
    $("#SelectSector").trigger('change');
    jQuery('#selectedsectoroption').remove();

    //jQuery('#SelectSector').val('').trigger('change'); 

    jQuery('#SelectDivision').val($("#SelectDivision option:first").val());
    $("#SelectDivision").trigger('change');
    jQuery('#selecteddivisionoption').remove();

    //jQuery('#SelectDivision').val('').trigger('change'); 

    jQuery('#SelectCategory').val($("#SelectCategory option:first").val());
    $("#SelectCategory").trigger('change');
    jQuery('#selectedcategoryoption').remove();

    //jQuery('#SelectCategory').val('').trigger('change'); 

    jQuery('#SelectClass').val($("#SelectClass option:first").val());
    $("#SelectClass").trigger('change');
    jQuery('#selectedclassoption').remove();

    //jQuery('#SelectClass').val('').trigger('change'); 

    jQuery('#SelectZones').val($("#SelectZones option:first").val());
    $("#SelectZones").trigger('change');
    jQuery('#selectedzoneoption').remove();


    //jQuery('#SelectZones').val('').trigger('change'); 

    jQuery('#SelectNationality').val($("#SelectNationality option:first").val());
    $("#SelectNationality").trigger('change');
    jQuery('#selectednationalityoption').remove();

    //jQuery('#SelectNationality').val('').trigger('change'); 

    jQuery('#SelectSecondNationality').val($("#SelectSecondNationality option:first").val());
    $("#SelectSecondNationality").trigger('change');
    jQuery('#selectedsecondNationalityoptiopn').remove();

    //jQuery('#SelectSecondNationality').val('').trigger('change'); 

    $('#inputhiddenContact').val('');
}

function initselect() {
    SelectMaritalCommands();
    SelectMilitaryCommands();
    SelectReligionCommands();
    SelectJobCommands();
    SelectBloodGroupCommands();
    SelectBirthZonesCommands();
    SelectBusinessCommands();
    SelectTemplateCommands();
    SelectGroupCommands();
    SelectSectionCommands();
    SelectSectorCommands();
    SelectDivisionCommands();
    SelectCategoryCommands();
    SelectClassCommands();
    SelectZonesCommands();
    SelectNationalityCommands();
    SelectSecondNationalityCommands();}

//init
function InitContacts() {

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
                Contacts_Qry('load', '');           
                $("#checkboxActiveContact").prop("checked", true);
                jQuery('#divShowProgress').remove();
                initselect();                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });    

}