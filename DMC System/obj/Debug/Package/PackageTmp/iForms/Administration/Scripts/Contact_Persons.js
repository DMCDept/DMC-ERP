jQuery(window).ready(
    function () {
        InitContact_Person();
    }
);

//Save
function Contact_Persons_Save() {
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

    let ContactQID = jQuery('#SelectContact').val();
    let SID = $('#inputhiddenContact_Person').val();

    if (SID === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push('');//SID   1
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(SID);//SID  2
        argument.push(SID);//SIDOld 3
    }

    var standardDiv = jQuery('#DataTabStandard');
    

    let Title = standardDiv.find('#inputTitle').val();
    argument.push(Title);//Title    4

    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     5

    let PersonQID = jQuery('#SelectPerson').val();
    argument.push(PersonQID); //PersonQID 6

    let Mobile = jQuery('#inputMobile').val();
    argument.push(Mobile);//Mobile    7

    let Tel = jQuery('#inputTel').val();
    argument.push(Tel);//Tel    8

    let Fax = jQuery('#inputFax').val();
    argument.push(Fax);//Fax    9

    let Priority = jQuery('#inputPriority').val();
    argument.push(Priority);//Priority    10

    var Notes = standardDiv.find('#textareaNotes').val();
    argument.push(Notes);//Notes     11
          
   

    argument.push('');//iModify     12
    argument.push('');//iModifyTime   13
    argument.push('');//iModifySystem    14
    argument.push('');//iModifyDevice    15
    argument.push('');//iUser    16


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Upd";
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
                if (SID === '') ShowNewContact_Person(response.d);
                else UpdateContact_PersonRow(argument);
                clearForm();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Person", "before");
            }
        });
}

function ShowNewContact_Person(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Person", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SID = row["SID"];
        var PersonQID = row["PersonQID"];
        var Mobile = row["Mobile"];
        var ContactQID_Name = row["ContactQID_Name"];
        var PersonQID_Name = row["PersonQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + SID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-PersonQID_NameField">' + PersonQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-MobileField">' + Mobile + '</td>';
               
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Persons_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Persons_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Person').prepend(newrowdetails);

}

function UpdateContact_PersonRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var ContactQID = row[0];
    var SID = row[2];
    var Mobile = row[7];

    $('#inputhiddenContact').val(ContactQID);
    $('#inputhiddenContact_Person').val(SID);
    var UpdRow = jQuery('#' + ContactQID + '-' + SID + '-tr');

    var ContactQID_Name = row["ContactQID_Name"];
    var PersonQID_Name = row["PersonQID_Name"];
    

    UpdRow.find('#' + ContactQID + '-' + SID + '-ContactQID_NameField').text(ContactQID_Name);
    UpdRow.find('#' + ContactQID + '-' + SID + '-PersonQID_NameField').text(PersonQID_Name);
    UpdRow.find('#' + ContactQID + '-' + SID + '-MobileField').text(Mobile);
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

    var ContactQID = $('#inputhiddenContact').val();
    var SID = $('#inputhiddenContact_Person').val();

    var keysArgu = [ContactQID, SID];

    let Key1St = keysArgu[0];
    let Key4Th = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Persons]';
    langArgu.push(ObjectName);//SID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + '' + '|' + '' +  '|' +Key4Th;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangTitle = langDiv.find('#inputTitle').val();
        var LangName = langDiv.find('#inputName').val();
        var LangNotes = langDiv.find('#textareaNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangTitle !== '') {
            Field = 'Title|' + LangTitle;
            langArgu.push(Field);
        }

        if (LangName !== '') {
            Field = 'Name|' + LangName;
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
                AlertDissmissalText(err, "Danger", "#divContact_Person", "before");
            }
        });
}

//Delete
function Contact_Persons_Delete() {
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


    let ContactQID = $('#inputhiddenContact').val();
    let SID = $('#inputhiddenContact_Person').val();


    argument.push(ContactQID);//ContactQID 
    argument.push(SID);//SID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Del";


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
                Contact_Persons_Qry('Search');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Person", "before");
            }
        });

}

function DeleteContact_Person(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Person", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ContactQID = row["ContactQID"];
    let SID = row["SID"];
    $('#inputhiddenContact').val(ContactQID);    
    $('#inputhiddenContact_Person').val(SID);

}

//Qry
function Contact_Persons_Qry(event) {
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
    argument.push('');//ContactQID 
    argument.push('');//SID 
    argument.push('');//PersonQID 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Qry";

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
                }
                ShowContact_PersonResults(response.d);
                ShowContact_Person(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Person", "before");
            }
        });


}

function ShowContact_PersonResults(result) {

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
        AlertDissmissalText(msg, cls, "#divContact_Person", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowContact_Person(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Person').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Person", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SID = row["SID"];
        var PersonQID = row["PersonQID"];
        var Mobile = row["Mobile"];
        var ContactQID_Name = row["ContactQID_Name"];
        var PersonQID_Name = row["PersonQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-PersonQID_NameField">' + PersonQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-MobileField">' + Mobile + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Persons_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Persons_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Person').append(rowdetails);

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
function Contact_Persons_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let SID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(SID);//SID
    argument.push('');//PersonQID    
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Qry";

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
                    ViewContact_Person(response.d);
                    ViewSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Person(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Person", "before");
            }
        });


}

function ViewContact_Person(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Person", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var ContactQID = row["ContactQID"];
    var SID = row["SID"];
    var Title = row["Title"];
    var Name = row["Name"];
    var PersonQID = row["PersonQID"];
    var Mobile = row["Mobile"];
    var Tel = row["Tel"];
    var Fax = row["Fax"];
    var Priority = row["Priority"];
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

    $('#inputhiddenContact_Person').val(SID);
    

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');

    //basictab   
    basicDiv.find('#inputMobile').val(Mobile); 
    basicDiv.find('#inputTel').val(Tel); 
    basicDiv.find('#inputFax').val(Fax); 
    basicDiv.find('#inputPriority').val(Priority); 
    standardDiv.find('#inputTitle').val(Title); 
    standardDiv.find('#inputName').val(Name);
    standardDiv.find('#textareaNotes').val(Notes);
   
    //systemtab
    jQuery('#labelSID').text(SID);
    jQuery('#labelContactQID').text(ContactQID);
    jQuery('#labelPersonQID').text(PersonQID);
    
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
        AlertDissmissalText(msg, cls, "#divContact_Person", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ContactQID = row["ContactQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var PersonQID = row["PersonQID"];
    var PersonQID_Name = row["PersonQID_Name"];

    if (ContactQID !== '' && PersonQID !== ''){
        $("#reqContactQIDLbl").addClass(["d-none"]);
        $("#SelectPerson").removeAttr("disabled");
        $("#reqPersonQIDLbl").addClass(["d-none"]);
        $("#uniPersonQIDLbl").addClass(["d-none"]);
    }

    if (ContactQID !== '') {
        let contactoption = '<optgroup id="optgroupSelectedcontactoptions" label="Selected Contact">\n';
        contactoption += '<option value="' + ContactQID + '">' + ContactQID_Name + '</option>\n';
        contactoption += '</optgroup>';
        jQuery('#SelectContact').append(contactoption);
        jQuery('#SelectContact').val(ContactQID);
        $("#SelectContact").change(function () {
            $(this).children("option:selected").val();
        });
    }   

    if (PersonQID !== '') {
        let personsoption = '<optgroup id="optgroupSelectedpersonsoptions" label="Selected Person">\n';
        personsoption += '<option value="' + PersonQID + '">' + PersonQID_Name + '</option>\n';
        personsoption += '</optgroup>';
        jQuery('#SelectPerson').append(personsoption);
        jQuery('#SelectPerson').val(PersonQID);
        $("#SelectPerson").change(function () {
            $(this).children("option:selected").val();
        });

    }    
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Person", "before");
        return;
    }

    let ContactQID = $('#inputhiddenContact').val();
    let SID = $('#inputhiddenContact_Person').val();
    let ObjectName = '[iCnt].[Contact_Persons]';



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


        if (ColumnName === 'Title')
            langDiv.find('#inputTitle').val(DataText);

        if (ColumnName === 'Name')
            langDiv.find('#inputName').val(DataText);

        if (ColumnName === 'Notes')
            langDiv.find('#textareaNotes').val(DataText);
    }


}

//Clear
function clearForm() {
    var basicDataDiv = jQuery('#basictab');
    basicDataDiv.find('#inputMobile').val('');
    basicDataDiv.find('#inputTel').val('');
    basicDataDiv.find('#inputFax').val('');
    basicDataDiv.find('#inputPriority').val(''); 
    

    jQuery('#SelectContact').val('');
    $("#optgroupSelectedcontactoptions").remove();
    $("#reqContactQIDLbl").removeClass(["d-none"]);
    $("#SelectPerson").attr("disabled", "true");

    jQuery('#SelectPerson').val('');
    $("#optgroupSelectedpersonsoptions").remove();
    $("#reqPersonQIDLbl").removeClass(["d-none"]);

   
         
    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputTitle').val("");
    standardDiv.find('#inputName').val("");
    standardDiv.find('#textareaNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputTitle').val('');
        langDiv.find('#inputName').val('');
        langDiv.find('#textareaNotes').val('');

    }
}

//init
function InitContact_Person() {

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
                Contact_Persons_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

