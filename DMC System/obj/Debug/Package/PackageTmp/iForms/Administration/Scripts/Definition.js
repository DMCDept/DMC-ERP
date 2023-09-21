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

    if (iQID === '') {
        argument.push('');//iQID   0
    }
    else {
        argument.push(iQID);//iQID   0
        argument.push(iQID);//iQIDOld 1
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
    argument.push(BirthDate);//BirthDate   12

    let BirthZoneQID = jQuery('#selectBirthZone').val();
    if (BirthZoneQID === "Clear")
        BirthZoneQID = '';
    else
        BirthZoneQID = jQuery('#selectBirthZone').val();
    argument.push(BirthZoneQID);//BirthZoneQID   13

    let PlaceOfBirth = jQuery('#inputPlaceOfBirth').val();
    argument.push(PlaceOfBirth);//PlaceOfBirth    14

    let Gender = jQuery('#SelectGender').val();
    argument.push(Gender);//Gender    15

    let MaritalQID = jQuery('#selectMarital').val();
    if (MaritalQID === "Clear")
        MaritalQID = '';
    else
        MaritalQID = jQuery('#selectMarital').val();
    argument.push(MaritalQID);//MaritalQID    16

    let NumberOfDependents = jQuery('#inputNumberOfDependents').val();
    argument.push(NumberOfDependents);//NumberOfDependents     17

    let ReligionQID = jQuery('#selectReligion').val();
    if (ReligionQID === "Clear")
        ReligionQID = '';
    else
        ReligionQID = jQuery('#selectReligion').val();
    argument.push(ReligionQID);//ReligionQID      18

    let NationalityQID = jQuery('#selectNationality').val();
    if (NationalityQID === "Clear")
        NationalityQID = '';
    else
        NationalityQID = jQuery('#selectNationality').val();
    argument.push(NationalityQID);//NationalityQID    19     

    let MilitaryQID = jQuery('#selectMilitary').val();
    if (MilitaryQID === "Clear")
        MilitaryQID = '';
    else
        MilitaryQID = jQuery('#selectMilitary').val();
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

    let BusinessQID = jQuery('#selectBusiness').val();
    if (BusinessQID === "Clear")
        BusinessQID = '';
    else
        BusinessQID = jQuery('#selectBusiness').val();
    argument.push(BusinessQID);//BusinessQID         29

    let National = jQuery('#inputNational').val();
    argument.push(National);//National        30
    let Passport = jQuery('#inputPassport').val();
    argument.push(Passport);//Passport      31
    let DriverLicense = jQuery('#inputDriverLicense').val();
    argument.push(DriverLicense);//DriverLicense      32

    let BloodGroupQID = jQuery('#selectBloodGroup').val();
    if (BloodGroupQID === "Clear")
        BloodGroupQID = '';
    else
        BloodGroupQID = jQuery('#selectBloodGroup').val();
    argument.push(BloodGroupQID);//BloodGroupQID     33    

    let JobQID = jQuery('#selectJob').val();
    if (JobQID === "Clear")
        JobQID = '';
    else
        JobQID = jQuery('#selectJob').val();
    argument.push(JobQID);//JobQID     34

    let SecondNationalityQID = jQuery('#selectSecondNationality').val();
    if (SecondNationalityQID === "Clear")
        SecondNationalityQID = '';
    else
        SecondNationalityQID = jQuery('#selectSecondNationality').val();
    argument.push(SecondNationalityQID);//SecondNationalityQID     35

    let ZoneQID = jQuery('#selectZones').val();
    if (ZoneQID === "Clear")
        ZoneQID = '';
    else 
        ZoneQID = jQuery('#selectZones').val();
    argument.push(ZoneQID);//ZoneQID     36

    let ClassQID = jQuery('#selectClass').val();
    if (ClassQID === "Clear")
        ClassQID = '';
    else
        ClassQID = jQuery('#selectClass').val();
    argument.push(ClassQID);//ClassQID    37

    let CategoryQID = jQuery('#selectCategory').val();
    if (CategoryQID === "Clear")
        CategoryQID = '';
    else
        CategoryQID = jQuery('#selectCategory').val();
    argument.push('');//CategoryQID     38

    let DivisionQID = jQuery('#selectDivision').val();
    if (DivisionQID === "Clear")
        DivisionQID = '';
    else
        DivisionQID = jQuery('#selectDivision').val();
    argument.push(DivisionQID);//DivisionQID     39

    let SectorQID = jQuery('#selectSector').val();
    if (SectorQID === "Clear")
        SectorQID = '';
    else
        SectorQID = jQuery('#selectSector').val();
    argument.push(SectorQID);//SectorQID     40

    let SectionQID = jQuery('#selectSection').val();
    if (SectionQID === "Clear")
        SectionQID = '';
    else
        SectionQID = jQuery('#selectSection').val();
    argument.push(SectionQID);//SectionQID     41

    let GroupQID = jQuery('#selectGroup').val();
    if (GroupQID === "Clear")
        GroupQID = '';
    else
        GroupQID = jQuery('#selectGroup').val();
    argument.push(GroupQID);//GroupQID    42

    let TemplateQID = jQuery('#selectTemplate').val();
    if (TemplateQID === "Clear")
        TemplateQID = '';
    else
        TemplateQID = jQuery('#selectTemplate').val();
    argument.push(TemplateQID);//TemplateQID    43

    RepQID = $('#inputhiddenReps').val();
    argument.push(RepQID);//RepQID     44
    

    argument.push('');//ImageURL    45

    let Active = $("input[name='RadioActiveContact']:checked").val();
    argument.push(Active);//Active    46

    let iInUserName = jQuery('#inputUserName').val();
    argument.push(iInUserName);//iInUserName     47

    var Notes = standardDiv.find('#textareaNotes').val();
    argument.push(Notes);//Notes     48

    argument.push('');//iModify     49
    argument.push('');//iModifyTime    50
    argument.push('');//iModifySystem    51
    argument.push('');//iModifyDevice    52
    argument.push('');//iUser    53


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
                    saveTableLocalizations(response.d);
                    if (iQID === '') ShowNewContacts(response.d);
                    else  UpdateContactRow(argument);
                    clearForm();     
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContacts", "after");
            }
        });
}

function ShowNewContacts(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "after");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactID = row["ID"];
        var ContactName = row["Name"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-IDField">' + ContactID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + ContactName + '</td>';
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Contacts_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Contacts_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }
    
    $('#tbodyContact').prepend(newrowdetails);

}

function UpdateContactRow(data) {
    
    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenContact').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var ContactID = row[2];
    var ContactName = row[4];

    UpdRow.find('#' + iQID + '-IDField').text(ContactID);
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

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangName = langDiv.find('#inputName').val();
        var LangFirstName = langDiv.find('#inputFirstName').val();
        var LangSecondName = langDiv.find('#inputSecondName').val();
        var LangThirdName = langDiv.find('#inputThirdName').val();
        var LangFourthName = langDiv.find('#inputFourthName').val();
        var LangFamilyName = langDiv.find('#inputFamilyName').val();
        var LangTitle = langDiv.find('#inputTitle').val();
        var LangNickname = langDiv.find('#inputNickname').val();
        var LangNotes = langDiv.find('#textareaNotes').val();




        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID
        if (LangName !== '') {
            let Field = 'Name|' + LangName;
            langArgu.push(Field);
        }
        if (LangFirstName !== '') {
            Field = 'FirstName|' + LangFirstName;
            langArgu.push(Field);
        }
        if (LangSecondName !== '') {
            Field = 'SecondName|' + LangSecondName;
            langArgu.push(Field);
        }
        if (LangThirdName !== '') {
            Field = 'ThirdName|' + LangThirdName;
            langArgu.push(Field);
        }
        if (LangFourthName !== '') {
            Field = 'FourthName|' + LangFourthName;
            langArgu.push(Field);
        }
        if (LangFamilyName !== '') {
            Field = 'FamilyName|' + LangFamilyName;
            langArgu.push(Field);
        }
        if (LangTitle !== '') {
            Field = 'Title|' + LangTitle;
            langArgu.push(Field);
        }
        if (LangNickname !== '') {
            Field = 'Nickname|' + LangNickname;
            langArgu.push(Field);
        }
        if (LangNotes !== '') {
            Field = 'Notes|' + LangNotes;
            langArgu.push(Field);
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
                $('#resultLbl').text(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContacts", "after");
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

    iQID = $('#inputhiddenContact').val();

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
                $('#resultLbl').text(response.d);
                Contacts_Qry('Search', '');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContacts", "after");
            }
        });
    
}

function DeleteContact(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "after");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    $('#inputhiddenContact').val('');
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

    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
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
                AlertDissmissalText(err, "Danger", "#divContacts", "after");
            }
        });
    
    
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
        AlertDissmissalText(msg, cls, "#divContacts", "after");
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

        let rep = $('#inputhiddenReps').val();

        if (rep === '')
            $('#inputhiddenReps').val(iQIDrep);
        
        var repData = '';

        repData = Rep.replace('<!--iUIDrep-->', iUIDrep);
        repData = repData.replace('<!--iQIDrep-->', iQIDrep);
        repData = repData.replace('<!--Namerep-->', Namerep);
        repData = repData.replace('[RepFunctions]', "Show" + Namerep + "Inputs();");        
        aa = aa + repData;     
        
    }
    jQuery('#btnRep').html(aa);   
    jQuery('#labelRepQID').text($('#inputhiddenReps').val());


    $("#btnRep>button").eq(0).addClass(["focus"]);
}

function ShowContacts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "after");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    let rep = $('#inputhiddenReps').val();
    for (c = 0; c < rows.iData.length; ++c) {       

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactID = row["ID"];
        var ContactName = row["Name"];
        var RepQID = row["RepQID"];

        if (rep !== RepQID)
            continue;

        rowdetails += '<tr class="align-content-center" id="' + iQID +'-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID +'-IDField">' + ContactID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID +'-NameField">' + ContactName + '</td>';
        rowdetails += '<td>';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Contacts_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Contacts_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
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
        AlertDissmissalText(msg, cls, "#divContacts", "after");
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
                AlertDissmissalText(err, "Danger", "#divContacts", "after");
            }
        });


}

function ViewContact(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "after");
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

    $('#inputhiddenContact').val('');

    $('#inputhiddenContact').val(iQID);
    $('#inputhiddenReps').val(RepQID);

    var standardDiv = jQuery('#DataTabStandard');

    let EmptyLbl = 'This Field Is Empty';


    //basictab
    $("input[name='RadioActiveContact']:checked").val(Active);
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

    //identitytab
    jQuery('#inputUserName').val(iInUserName);
    jQuery('#inputBirthDate').val(BirthDate);
    jQuery('#inputPlaceOfBirth').val(PlaceOfBirth);
    jQuery('#SelectGender').val(Gender);
    jQuery('#inputNumberOfDependents').val(NumberOfDependents);
    jQuery('#inputSocialInsuranceNo').val(SocialInsuranceNo);
    jQuery('#inputTaxRegistrationCode').val(TaxRegistrationCode);
    jQuery('#inputTaxSalesRegistrationCode').val(TaxSalesRegistrationCode);
    jQuery('#inputCommercialRegisterationNO').val(CommercialRegisterationNO);
    jQuery('#inputCommercialRegisterationDate').val(CommercialRegisterationDate);
    jQuery('#inputEstablishedDate').val(EstablishedDate);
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

            
    jQuery('#selectZones').val(ZoneQID);       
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
        AlertDissmissalText(msg, cls, "#divContacts", "after");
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
    var SecondNationalityQID = row["SecondNationalityQID"];
    var ZoneQID = row["ZoneQID"];
    var ClassQID = row["ClassQID"];
    var CategoryQID = row["CategoryQID"];
    var DivisionQID = row["DivisionQID"];
    var SectorQID = row["SectorQID"];
    var SectionQID = row["SectionQID"];
    var GroupQID = row["GroupQID"];
    var TemplateQID = row["TemplateQID"];

    var iLangMilitaryQID_Name = row["iLangMilitaryQID_Name"];
    var iLangMaritalQID_Name = row["iLangMaritalQID_Name"];
    var iLangReligionQID_Name = row["iLangReligionQID_Name"];
    var iLangBusinessQID_Name = row["iLangBusinessQID_Name"];
    var iLangBloodGroupQID_Name = row["iLangBloodGroupQID_Name"];
    var iLangJobQID_Name = row["iLangJobQID_Name"];
    var iLangClassQID_Name = row["iLangClassQID_Name"];
    var iLangCategoryQID_Name = row["iLangCategoryQID_Name"];
    var iLangDivisionQID_Name = row["iLangDivisionQID_Name"];
    var iLangSectorQID_Name = row["iLangSectorQID_Name"];
    var iLangSectionQID_Name = row["iLangSectionQID_Name"];
    var iLangGroupQID_Name = row["iLangGroupQID_Name"];
    var iLangTemplateQID_Name = row["iLangTemplateQID_Name"];
    var iLangBirthZoneQID_Name = row["iLangBirthZoneQID_Name"];
    var iLangZoneQID_Name = row["iLangZoneQID_Name"];
    var iLangNationalityQID_Name = row["iLangNationalityQID_Name"];
    var iLangSecondNationalityQID_Name = row["iLangSecondNationalityQID_Name"];

    // Classification Tab select Commands
    //------------------------Employee 

    let birthzoneoption = '<optgroup id="optgroupBirthZoneOptions" label="Selected Zone">\n';
    if (BirthZoneQID === '')
        birthzoneoption += '<option value="">Please Select Birth Zone</option>\n';
    else
        birthzoneoption += '<option value="' + BirthZoneQID + '">' + iLangBirthZoneQID_Name + '</option>\n';
    birthzoneoption += '</optgroup>';
    jQuery('#SelectBirthZone').append(birthzoneoption);
    jQuery('#SelectBirthZone').val(BirthZoneQID);
    $("#SelectBirthZone").change(function () {
        $(this).children("option:selected").val();
    });

    let maritaloption = '<optgroup id="optgroupMaritalOptions" label="Selected Marital">\n';
    if (MaritalQID === '')
        maritaloption += '<option value="">Please Select Marital</option>\n';
    else
        maritaloption += '<option value="' + MaritalQID + '">' + iLangMaritalQID_Name + '</option>\n';
    maritaloption += '</optgroup>';
    jQuery('#SelectMarital').append(maritaloption);
    jQuery('#SelectMarital').val(MaritalQID);
    $("#SelectMarital").change(function () {
        $(this).children("option:selected").val();
    });

    let militaryoption = '<optgroup id="optgroupMilitaryOptions" label="Selected Military">\n';
    if (MilitaryQID === '')
        militaryoption += '<option value="">Please Select Military</option>\n';
    else
        militaryoption += '<option value="' + MilitaryQID + '">' + iLangMilitaryQID_Name + '</option>\n';
    militaryoption += '</optgroup>';
    jQuery('#SelectMilitary').append(militaryoption);
    jQuery('#SelectMilitary').val(MilitaryQID);
    $("#SelectMilitary").change(function () {
        $(this).children("option:selected").val();
    });

    let religionoption = '<optgroup id="optgroupReligionOptions" label="Selected Religion">\n';
    if (ReligionQID === '')
        religionoption += '<option value="">Please Select Religion</option>\n';
    else
        religionoption += '<option value="' + ReligionQID + '">' + iLangReligionQID_Name + '</option>\n';
    religionoption += '</optgroup>';
    jQuery('#SelectReligion').append(religionoption);
    jQuery('#SelectReligion').val(ReligionQID);
    $("#SelectReligion").change(function () {
        $(this).children("option:selected").val();
    });

    let joboption = '<optgroup id="optgroupReligionOptions" label="Selected Job">\n';
    if (JobQID === '')
        joboption += '<option value="">Please Select Job</option>\n';
    else
        joboption += '<option value="' + JobQID + '">' + iLangJobQID_Name + '</option>\n';
    joboption += '</optgroup>';
    jQuery('#SelectJob').append(joboption);
    jQuery('#SelectJob').val(JobQID);
    $("#SelectJob").change(function () {
        $(this).children("option:selected").val();
    });
     
    let bloodGroupoption = '<optgroup id="optgroupBloodGroupOptions" label="Selected Blood Group">\n';
    if (BloodGroupQID === '')
        bloodGroupoption += '<option value="">Please Select Blood Group</option>\n';
    else
        bloodGroupoption += '<option value="' + BloodGroupQID + '">' + iLangBloodGroupQID_Name + '</option>\n';
    bloodGroupoption += '</optgroup>';
    jQuery('#SelectBloodGroup').append(bloodGroupoption);
    jQuery('#SelectBloodGroup').val(BloodGroupQID);
    $("#SelectBloodGroup").change(function () {
        $(this).children("option:selected").val();
    });

    //----------------------------Customer
    let businessoption = '<optgroup id="optgroupBusinessOptions" label="Selected Business">\n';
    if (BusinessQID === '')
        businessoption += '<option value="">Please Select Business</option>\n';
    else
        businessoption += '<option value="' + BusinessQID + '">' + iLangBusinessQID_Name + '</option>\n';
    businessoption += '</optgroup>';
    jQuery('#SelectBusiness').append(businessoption);
    jQuery('#SelectBusiness').val(MaritalQID);
    $("#SelectBusiness").change(function () {
        $(this).children("option:selected").val();
    });

    //------------------------All
    let templateoption = '<optgroup id="optgroupTemplateOptions" label="Selected Template">\n';
    if (TemplateQID === '')
        templateoption += '<option value="">Please Select Template</option>\n';
    else
        templateoption += '<option value="' + TemplateQID + '">' + iLangTemplateQID_Name + '</option>\n';
    templateoption += '</optgroup>';
    jQuery('#SelectTemplate').append(templateoption);
    jQuery('#SelectTemplate').val(TemplateQID);
    $("#SelectTemplate").change(function () {
        $(this).children("option:selected").val();
    });

    let groupoption = '<optgroup id="optgroupGroupOptions" label="Selected Group">\n';
    if (GroupQID === '')
        groupoption += '<option value="">Please Select Group</option>\n';
    else
        groupoption += '<option value="' + GroupQID + '">' + iLangGroupQID_Name + '</option>\n';
    groupoption += '</optgroup>';
    jQuery('#SelectGroup').append(groupoption);
    jQuery('#SelectGroup').val(GroupQID);
    $("#SelectGroup").change(function () {
        $(this).children("option:selected").val();
    });

    let sectionoption = '<optgroup id="optgroupSectionOptions" label="Selected Section">\n';
    if (SectionQID === '')
        sectionoption += '<option value="">Please Select Section</option>\n';
    else
        sectionoption += '<option value="' + SectionQID + '">' + iLangSectionQID_Name + '</option>\n';
    sectionoption += '</optgroup>';
    jQuery('#SelectSection').append(sectionoption);
    jQuery('#SelectSection').val(SectionQID);
    $("#SelectSection").change(function () {
        $(this).children("option:selected").val();
    });

    let sectoroption = '<optgroup id="optgroupSectorOptions" label="Selected Sector">\n';
    if (SectorQID === '')
        sectoroption += '<option value="">Please Select Sector</option>\n';
    else
        sectoroption += '<option value="' + SectorQID + '">' + iLangSectorQID_Name + '</option>\n';
    sectoroption += '</optgroup>';
    jQuery('#SelectSector').append(sectoroption);
    jQuery('#SelectSector').val(SectorQID);
    $("#SelectSector").change(function () {
        $(this).children("option:selected").val();
    });

    let divisionoption = '<optgroup id="optgroupDivisionOptions" label="Selected Division">\n';
    if (DivisionQID === '')
        divisionoption += '<option value="">Please Select Division</option>\n';
    else
        divisionoption += '<option value="' + DivisionQID + '">' + iLangDivisionQID_Name + '</option>\n';
    divisionoption += '</optgroup>';
    jQuery('#SelectDivision').append(divisionoption);
    jQuery('#SelectDivision').val(DivisionQID);
    $("#SelectDivision").change(function () {
        $(this).children("option:selected").val();
    });

    let categoryoption = '<optgroup id="optgroupCategoryOptions" label="Selected Category">\n';
    if (CategoryQID === '')
        categoryoption += '<option value="">Please Select Category</option>\n';
    else
        categoryoption += '<option value="' + CategoryQID + '">' + iLangCategoryQID_Name + '</option>\n';
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').append(categoryoption);
    jQuery('#SelectCategory').val(CategoryQID);
    $("#SelectCategory").change(function () {
        $(this).children("option:selected").val();
    });

    let classificationoption = '<optgroup id="optgroupClassOptions" label="Selected Classification">\n';
    if (ClassQID === '')
        classificationoption += '<option value="">Please Select Classification</option>\n';
    else
        classificationoption += '<option value="' + ClassQID + '">' + iLangClassQID_Name + '</option>\n';
    classificationoption += '</optgroup>';
    jQuery('#SelectClass').append(classificationoption);
    jQuery('#SelectClass').val(ClassQID);
    $("#SelectClass").change(function () {
        $(this).children("option:selected").val();
    });

    // Location Tab select Commands

    let zoneoption = '<optgroup id="optgroupBirthZoneOptions" label="Selected Zone">\n';
    if (ZoneQID === '')
        zoneoption += '<option value="">Please Select Zone</option>\n';
    else
        zoneoption += '<option id="#selectedCntZone" value="' + ZoneQID + '">' + iLangZoneQID_Name + '</option>\n';
    zoneoption += '</optgroup>';    
    jQuery('#selectZones').append(zoneoption);    
    jQuery('#selectZones').val(ZoneQID);
    $("#selectZones").change(function () {
        $(this).children("option:selected").val();
    });

    let nationalityoption = '<optgroup id="optgroupNationalityOptions" label="Selected Nationality">\n';
    if (NationalityQID === '')
        nationalityoption += '<option value="">Please Select Nationality</option>\n';
    else
        nationalityoption += '<option value="' + NationalityQID + '">' + iLangNationalityQID_Name + '</option>\n';
    nationalityoption += '</optgroup>';
    jQuery('#SelectNationality').append(nationalityoption);
    jQuery('#SelectNationality').val(NationalityQID);
    $("#SelectNationality").change(function () {
        $(this).children("option:selected").val();
    });

    let secondnationalityoption = '<optgroup id="optgroupSecondNationalityOptions" label="Selected Nationality">\n';
    if (SecondNationalityQID === '')
        secondnationalityoption += '<option value="">Please Select Nationality</option>\n';
    else
        secondnationalityoption += '<option value="' + SecondNationalityQID + '">' + iLangSecondNationalityQID_Name + '</option>\n';
    secondnationalityoption += '</optgroup>';
    jQuery('#SelectSecondNationality').append(secondnationalityoption);
    jQuery('#SelectNationality').val(SecondNationalityQID);
    $("#SelectNationality").change(function () {
        $(this).children("option:selected").val();
    });

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContacts", "after");
        return;
    }


    let ContactiQID = $('#inputhiddenContact').val();
    let ObjectName = '[iCnt].[Contacts]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DataTab');


        if (ColumnName === 'Name')
            langDiv.find('#inputName').val(DataText);
        if (ColumnName === 'FirstName')
            langDiv.find('#inputFirstName').val(DataText);
        if (ColumnName === 'SecondName')
            langDiv.find('#inputSecondName').val(DataText);
        if (ColumnName === 'ThirdName')
            langDiv.find('#inputThirdName').val(DataText);
        if (ColumnName === 'FourthName')
            langDiv.find('#inputFourthName').val(DataText);
        if (ColumnName === 'FamilyName')
            langDiv.find('#inputFamilyName').val(DataText);
        if (ColumnName === 'Title')
            langDiv.find('#inputTitle').val(DataText);
        if (ColumnName === 'Nickname')
            langDiv.find('#inputNickname').val(DataText);
        if (ColumnName === 'Notes')
            langDiv.find('#textareaNotes').val(DataText);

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
    $('#inputhiddenContact').val('');
    var basicDataDiv = jQuery('#basictab');
    basicDataDiv.find('#inputContactID').val("");
    basicDataDiv.find('#inputiUID').val("");
    basicDataDiv.find('#SelectGender').val("");

    var standardDiv = jQuery('#DataTabStandard');

    standardDiv.find('#inputName').val("");
    standardDiv.find('#inputFirstName').val("");
    standardDiv.find('#inputSecondName').val("");
    standardDiv.find('#inputThirdName').val("");
    standardDiv.find('#inputFourthName').val("");
    standardDiv.find('#inputFamilyName').val("");
    standardDiv.find('#inputTitle').val("");
    standardDiv.find('#inputNickname').val("");
    standardDiv.find('#textareaNotes').val("");

    var identityDataDiv = jQuery('#identitytab');
    identityDataDiv.find('#inputBirthDate').val("");
    identityDataDiv.find('#inputPlaceOfBirth').val("");
    identityDataDiv.find('#inputNumberOfDependents').val("");
    identityDataDiv.find('#inputSocialInsuranceNo').val("");
    identityDataDiv.find('#inputTaxRegistrationCode').val("");
    identityDataDiv.find('#inputTaxSalesRegistrationCode').val("");
    identityDataDiv.find('#inputCommercialRegisterationNO').val("");
    identityDataDiv.find('#inputCommercialRegisterationDate').val("");
    identityDataDiv.find('#inputEstablishedDate').val("");
    identityDataDiv.find('#inputSiteURL').val("");
    identityDataDiv.find('#inputPassport').val("");
    identityDataDiv.find('#inputDriverLicense').val("");
    identityDataDiv.find('#inputUserName').val("");


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');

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

    jQuery('#SelectMilitary').val("Clear");
    jQuery('#SelectMarital').val("Clear");
    jQuery('#SelectReligion').val("Clear");
    jQuery('#SelectBirthZone').val("Clear");
    jQuery('#SelectJob').val("Clear");
    jQuery('#SelectBloodGroup').val("Clear");
    jQuery('#SelectBusiness').val("Clear");
    jQuery('#SelectTemplate').val("Clear");
    jQuery('#SelectGroup').val("Clear");
    jQuery('#SelectSection').val("Clear");
    jQuery('#SelectSector').val("Clear");
    jQuery('#SelectDivision').val("Clear");
    jQuery('#SelectCategory').val("Clear");
    jQuery('#SelectClass').val("Clear");
    jQuery('#selectZones').val("Clear");
    jQuery('#SelectNationality').val("Clear");
    jQuery('#SelectSecondNationality').val("Clear");
}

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
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });    

}

