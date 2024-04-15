//Save
function Contact_Social_Links_Save() {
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
    let SID = $('#inputhiddenContact_Social_Link').val();
    let event = '';

    if (SID === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push('');//SID   1
        event = 'Insert';
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(SID);//SID  2
        argument.push(SID);//SIDOld 3
        event = 'Update';
    }

    var standardDiv = jQuery('#Social_LinkDataTabStandard');
    

    let Social = jQuery('#inputSocial').val();
    argument.push(Social);//Social    4
    
    let URL = jQuery('#inputSocial_LinkURL').val();
    argument.push(URL);//URL    5

    let Order = jQuery('#inputSocial_LinkOrder').val();
    argument.push(Order);//Order    6

    let IsDefault = '';
    if ($("#checkboxSocial_LinkIsDefault").is(':checked'))
        IsDefault = true;
    else
        IsDefault = false;
    argument.push(IsDefault);//IsDefault    7

    let IsDeleted = '';
    if ($("#checkboxSocial_LinkIsDeleted").is(':checked'))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted    8

    var UserName = jQuery('#inputSocial_LinkUserName').val();
    argument.push(UserName);//UserName     9

    let Password = jQuery('#inputSocial_LinkPassword').val();
    argument.push(Password);//Password    10

    var ConnectionNotes = standardDiv.find('#textareaSocial_LinkConnectionNotes').val();
    argument.push(ConnectionNotes);//ConnectionNotes     11
          
    argument.push('');//iModify     12

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Cnt/Contact_Social_Links.asmx/iCnt_Contact_Social_Links_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Social_Links.asmx/iCnt_Contact_Social_Links_Sp_Upd";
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
                //saveTableLocalizations(response.d);
                if (SID === '') ShowNewContact_Social_Link(response.d);
                else UpdateContact_Social_LinkRow(response.d);
                clearSocial_LinkForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Social_Link(result) {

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
        var ContactQID = row["ContactQID"];
        var SID = row["SID"];
        var Social = row["Social"];
        var URL = row["URL"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + SID + '-Socialtr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-SocialField">' + Social + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-SocialURLField">' + URL + '</td>';
               
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Social_Links_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addSocial_Links-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Social_Links_View(' + "'DeleteCick'" + ', this.name);" data-target="#delSocial_LinkModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Social_Link').prepend(newrowdetails);

}

function UpdateContact_Social_LinkRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    var ContactQID = row["ContactQID"];
    var SID = row["SID"];
    var Social = row["Social"];
    var URL = row["URL"];

    var UpdRow = jQuery('#' + ContactQID + '-' + SID + '-Socialtr');

    UpdRow.find('#' + ContactQID + '-' + SID + '-SocialField').text(Social);
    UpdRow.find('#' + ContactQID + '-' + SID + '-SocialURLField').text(URL);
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

    var ContactQID = jQuery('#SelectContact').val();
    var SID = $('#inputhiddenContact_Social_Link').val();

    var keysArgu = [ContactQID, SID];

    let Key1St = keysArgu[0];
    let Key4Th = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Social_Links]';
    langArgu.push(ObjectName);//SID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + '' + '|' + '' +  '|' +Key4Th;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangConnectionNotes = langDiv.find('#textareaSocial_LinkConnectionNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangConnectionNotes !== '') {
            Field = 'ConnectionNotes|' + LangConnectionNotes;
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
function Contact_Social_Links_Delete() {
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
    let SID = $('#inputhiddenContact_Social_Link').val();


    argument.push(ContactQID);//ContactQID 
    argument.push(SID);//SID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Social_Links.asmx/iCnt_Contact_Social_Links_Sp_Del";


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
                jQuery('#' + ContactQID + '-' + SID + '-Socialtr').remove();
                $('#inputhiddenContact_Social_Link').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
               },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Social_Link(result) {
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
    $('#inputhiddenContact_Social_Link').val(SID);

}

//Qry
function Contact_Social_Links_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_Social_LinksLoad").removeClass(["d-none"]);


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
    let Top = 'Top ' + jQuery('#inputTopSocial_Links').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchSocial_Links').val();
    argument.push("%" + Keyword + "%");//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Social_Links.asmx/iCnt_Contact_Social_Links_Sp_Qry";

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
                ShowContact_Social_LinkResults(response.d);
                ShowContact_Social_Link(response.d);
                $("#Contact_Social_LinksLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_Social_LinkResults(result) {

    var rows = JSON.parse(result);

    var Records = jQuery('#btnRecordsNoSocial_Links').html();
    jQuery('#btnRecordsNoSocial_Links').html('');
    var Result = jQuery('#btnResultOfRecordsSocial_Links').html();
    jQuery('#btnResultOfRecordsSocial_Links').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNoSocial_Links').append(tRecords);
    $('#btnResultOfRecordsSocial_Links').append(tResult);

}

function ShowContact_Social_Link(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Social_Link').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SID = row["SID"];
        var Social = row["Social"];
        var URL = row["URL"];

        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + SID + '-Socialtr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-SocialField">' + Social + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-SocialURLField">' + URL + '</td>';

        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Social_Links_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addSocial_Links-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Social_Links_View(' + "'DeleteCick'" + ', this.name);" data-target="#delSocial_LinkModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Social_Link').append(rowdetails);

}

//View
function Contact_Social_Links_View(event, Argu) {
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
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Social_Links.asmx/iCnt_Contact_Social_Links_Sp_Qry";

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
                    ViewContact_Social_Link(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Social_Link(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ViewContact_Social_Link(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var ContactQID = row["ContactQID"];
    var SID = row["SID"];
    var Social = row["Social"];
    var URL = row["URL"];
    var Order = row["Order"];
    var IsDefault = row["IsDefault"];
    var IsDeleted = row["IsDeleted"];
    var UserName = row["UserName"];
    var Password = row["Password"];
    var ConnectionNotes = row["ConnectionNotes"];
    var iAccountQID = row["iAccountQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Social_Link').val(SID);
    $('#inputhiddenContactName').val(ContactQID_Name);
    

    var standardDiv = jQuery('#Social_LinkDataTabStandard');
    var basicDiv = jQuery('#basicSocial_Linkstab');

    //basicSocial_Linkstab   
    basicDiv.find('#inputSocial').val(Social);
    basicDiv.find('#inputSocial_LinkURL').val(URL); 
    basicDiv.find('#inputSocial_LinkOrder').val(Order); 

    if (IsDefault === true || IsDefault === 'True')
        $("#checkboxSocial_LinkIsDefault").prop("checked", true);
    else
        $("#checkboxSocial_LinkIsDefault").prop("checked", false);
    if (IsDeleted === true || IsDeleted === 'True')
        $("#checkboxSocial_LinkIsDeleted").prop("checked", true);
    else
        $("#checkboxSocial_LinkIsDeleted").prop("checked", false);

    basicDiv.find('#inputSocial_LinkUserName').val(UserName);
    basicDiv.find('#inputSocial_LinkPassword').val(Password); 
    standardDiv.find('#textareaSocial_LinkConnectionNotes').val(ConnectionNotes);
   
    jQuery('#labelSocial_LinkSID').text(SID);    
    //trackingtab
    jQuery('#labelSocial_LinkiEntry').text(iEntry);
    jQuery('#labelSocial_LinkiEntryTime').text(iEntryTime);
    jQuery('#labelSocial_LinkiEntrySystem').text(iEntrySystem);
    jQuery('#labelSocial_LinkiEntryDevice').text(iEntryDevice);
    jQuery('#labelSocial_LinkiModify').text(iModify);
    jQuery('#labelSocial_LinkiModifyTime').text(iModifyTime);
    jQuery('#labelSocial_LinkiModifySystem').text(iModifySystem);
    jQuery('#labelSocial_LinkiModifyDevice').text(iModifyDevice);

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let ContactQID = jQuery('#SelectContact').val();
    let SID = $('#inputhiddenContact_Social_Link').val();
    let ObjectName = '[iCnt].[Contact_Social_Links]';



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


        if (ColumnName === 'ConnectionNotes')
            langDiv.find('#textareaSocial_LinkConnectionNotes').val(DataText);
    }


}

//Clear
function clearSocial_LinkForm() {
    var basicDataDiv = jQuery('#basicSocial_Linkstab');
    basicDataDiv.find('#inputSocial').val("");
    basicDataDiv.find('#inputSocial_LinkURL').val(""); 
    basicDataDiv.find('#inputSocial_LinkOrder').val(''); 
    basicDataDiv.find('#inputSocial_LinkUserName').val("");
    basicDataDiv.find('#inputSocial_LinkPassword').val(""); 
    $("#checkboxSocial_LinkIsDefault").prop("checked", false);
    $("#checkboxSocial_LinkIsDeleted").prop("checked", false);
                
    var standardDiv = jQuery('#Social_LinkDataTabStandard');
    standardDiv.find('#textareaSocial_LinkConnectionNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#textareaSocial_LinkConnectionNotes').val('');

    }

    $('#inputhiddenContact_Social_Link').val('');
}
