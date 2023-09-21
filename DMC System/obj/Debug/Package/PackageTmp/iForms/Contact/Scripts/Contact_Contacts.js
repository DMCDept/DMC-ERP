//Save
function Contact_Contacts_Save() {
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
    let SID = $('#inputhiddenContact_Contacts').val();
    let event = '';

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

    var standardDiv = jQuery('#ContactDataTabStandard');
    
    let TypeQID = jQuery('#SelectContactType').val();
    argument.push(TypeQID); //TypeQID 4

    let ContactData = standardDiv.find('#inputContactData').val();
    argument.push(ContactData);//ContactData    5

    let Order = jQuery('#inputContactOrder').val();
    argument.push(Order);//Order    6

    let IsDefault = '';
    if ($("#checkboxContactIsDefault").is(':checked'))
        IsDefault = true;
    else
        IsDefault = false;
    argument.push(IsDefault);//IsDefault    7

    let IsDeleted = '';
    if ($("#checkboxContactIsDeleted").is(':checked'))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted   8

    let Notes = standardDiv.find('#textareaContactNotes').val();
    argument.push(Notes);//Notes     9
          
    argument.push('');//iModify     10

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Cnt/Contact_Contacts.asmx/iCnt_Contact_Contacts_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Contacts.asmx/iCnt_Contact_Contacts_Sp_Upd";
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
                if (SID === '') ShowNewContact_Contact(response.d);
                else UpdateContact_ContactRow(response.d);
                clearContactForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Contact(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }
    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ContactQID = row["ContactQID"];
        let SID = row["SID"];
        let TypeQID = row["TypeQID"];
        let ContactData = row["Data"];
        let TypeQID_Name = row["TypeQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + SID + '-Contact-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';


        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID+ '-ContactDataField">' + ContactData + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID+ '-ContactTypeQID">' + TypeQID_Name + '</td>';

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Contacts_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addContact-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Contacts_View(' + "'DeleteCick'" + ', this.name);" data-target="#delContactModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }
    $('#tbodyContact_Contact').prepend(newrowdetails);

}

function UpdateContact_ContactRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    let ContactQID = row["ContactQID"];
    let SID = row["SID"];
    let TypeQID = row["TypeQID"];
    let ContactData = row["Data"];
    let TypeQID_Name = row["TypeQID_Name"];

    var UpdRow = jQuery('#' + ContactQID + '-' + SID + '-Contact-tr');


    UpdRow.find('#' + ContactQID + '-' + SID+ '-ContactDataField').text(ContactData);
    UpdRow.find('#' + ContactQID + '-' + SID+ '-ContactTypeQID').text(TypeQID_Name);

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

    let ContactQID = $('#inputhiddenContact').val();
    let SID = $('#inputhiddenContact_Contacts').val();

    var keysArgu = [ContactQID, SID];

    let Key1St = keysArgu[0];
    let Key4Th = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Contacts]';
    langArgu.push(ObjectName);//SID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + '' + '|' + '' +  '|' +Key4Th;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangContactData = langDiv.find('#inputContactData').val();
        var LangNotes = langDiv.find('#textareaContactNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangContactData !== '') {
            Field = 'Data|' + LangContactData;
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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

//Delete
function Contact_Contacts_Delete() {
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
    let SID = $('#inputhiddenContact_Contacts').val();


    argument.push(ContactQID);//ContactQID 
    argument.push(SID);//SID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Contacts.asmx/iCnt_Contact_Contacts_Sp_Del";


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
                jQuery('#' + ContactQID + '-' + SID + '-Contact-tr').remove();
                $('#inputhiddenContact_Contacts').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Contact(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ContactQID = row["ContactQID"];
    let SID = row["SID"];
    $('#inputhiddenContact_Contacts').val(SID);

}

//Qry
function Contact_Contacts_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_ContactsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let ContactQID = jQuery('#SelectContact').val();
    argument.push(ContactQID);//ContactQID 
    argument.push('');//SID 
    argument.push('');//TypeQID 
    let Top = 'Top ' + jQuery('#inputTopContacts').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchContacts').val();
    argument.push("%" + Keyword + "%");//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Contacts.asmx/iCnt_Contact_Contacts_Sp_Qry";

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
                ShowContact_ContactResults(response.d);
                ShowContact_Contact(response.d);
                $("#Contact_ContactsLoad").addClass(["d-none"]);
                SelectContactTypeCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_ContactResults(result) {

    var rows = JSON.parse(result);

    var Records = jQuery('#btnRecordsNoContacts').html();
    jQuery('#btnRecordsNoContacts').html('');
    var Result = jQuery('#btnResultOfRecordsContacts').html();
    jQuery('#btnResultOfRecordsContacts').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNoContacts').append(tRecords);
    $('#btnResultOfRecordsContacts').append(tResult);

}

function ShowContact_Contact(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Contact').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ContactQID = row["ContactQID"];
        let SID = row["SID"];
        let TypeQID = row["TypeQID"];
        let ContactData = row["Data"];
        let TypeQID_Name = row["TypeQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + SID + '-Contact-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-ContactDataField">' + ContactData + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-ContactTypeQID">' + TypeQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Contacts_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addContact-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Contacts_View(' + "'DeleteCick'" + ', this.name);" data-target="#delContactModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Contact').append(rowdetails);

}

//View
function Contact_Contacts_View(event, Argu) {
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
    argument.push('');//TypeQID    
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Contacts.asmx/iCnt_Contact_Contacts_Sp_Qry";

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
                    ViewContact_Contact(response.d);
                    ViewContactSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Contact(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ViewContact_Contact(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    let ContactQID = row["ContactQID"];
    let SID = row["SID"];
    let TypeQID = row["TypeQID"];
    let ContactData = row["Data"];
    let Order = row["Order"];
    let IsDefault = row["IsDefault"];
    let IsDeleted = row["IsDeleted"];
    let Notes = row["Notes"];
    let iAccountQID = row["iAccountQID"];
    let ContactQID_Name = row["ContactQID_Name"];
    let TypeQID_Name = row["TypeQID_Name"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Contacts').val(SID);
    $('#inputhiddenTypeName').val(TypeQID_Name);
    

    var standardDiv = jQuery('#ContactDataTabStandard');
    var basicDiv = jQuery('#basicContacttab');

    //basictab   

    basicDiv.find('#inputContactOrder').val(Order);
    standardDiv.find('#inputContactData').val(ContactData); 
    standardDiv.find('#textareaContactNotes').val(Notes);
    if (IsDefault === true || IsDefault === 'True')
        $("#checkboxContactIsDefault").prop("checked", true);
    else
        $("#checkboxContactIsDefault").prop("checked", false);
    if (IsDeleted === true || IsDeleted === 'True')
        $("#checkboxContactIsDeleted").prop("checked", true);
    else
        $("#checkboxContactIsDeleted").prop("checked", false);

   
    //systemtab
    jQuery('#labelContactSID').text(SID);
    jQuery('#labelContactTypeQID').text(TypeQID);
    
    //trackingtab
    jQuery('#labelContactiAccountQID').text(iAccountQID);
    jQuery('#labelContactiEntry').text(iEntry);
    jQuery('#labelContactiEntryTime').text(iEntryTime);
    jQuery('#labelContactiEntrySystem').text(iEntrySystem);
    jQuery('#labelContactiEntryDevice').text(iEntryDevice);
    jQuery('#labelContactiModify').text(iModify);
    jQuery('#labelContactiModifyTime').text(iModifyTime);
    jQuery('#labelContactiModifySystem').text(iModifySystem);
    jQuery('#labelContactiModifyDevice').text(iModifyDevice);

}

function ViewContactSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);
    let TypeQID = row["TypeQID"];
    let TypeQID_Name = row["TypeQID_Name"];

    let typesoption = '<optgroup id="optgroupSelectedContacttypesoptions" label="Selected Type">\n';
    typesoption += '<option value="' + TypeQID + '">' + TypeQID_Name + '</option>\n';
    typesoption += '</optgroup>';
    jQuery('#SelectContactType').prepend(typesoption);
    jQuery('#SelectContactType').val(TypeQID);
    $("#SelectContactType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let ContactQID = $('#inputhiddenContact').val();
    let SID = $('#inputhiddenContact_Contacts').val();
    let ObjectName = '[iCnt].[Contact_Contacts]';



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


        if (ColumnName === 'Data')
            langDiv.find('#inputContactData').val(DataText);

        if (ColumnName === 'Notes')
            langDiv.find('#textareaContactNotes').val(DataText);
    }


}

//Clear
function clearContactForm() {
    var basicDataDiv = jQuery('#basicContacttab');
    basicDataDiv.find('#inputContactOrder').val(''); 

    $("#checkboxContactIsDefault").prop("checked", false);
    $("#checkboxContactIsDeleted").prop("checked", false);

       
    jQuery('#SelectContactType').val('');
    $("#SelectContactType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedContacttypesoptions").remove();
      
         
    var standardDiv = jQuery('#ContactDataTabStandard');
    standardDiv.find('#inputContactData').val("");
    standardDiv.find('#textareaContactNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputContactData').val('');
        langDiv.find('#textareaContactNotes').val('');

    }
    $('#inputhiddenContact_Contacts').val('');
}
