//Save
function Contact_Reps_Save() {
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
    let RepQID = jQuery('#SelectRep').val();
    let event = '';

    if ($('#inputhiddenContact_Rep').val() === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push(RepQID);//RepQID   1
        event = 'Insert';
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(RepQID);//RepQID  2
        argument.push(RepQID);//RepQIDOld 3
        event = 'Update';
    }
    var standardDiv = jQuery('#DataRepTabStandard');

    let IsCanceled = '';
    if ($("#checkboxRepIsCanceled").is(':checked'))
        IsCanceled = true;
    else
        IsCanceled = false;
    argument.push(IsCanceled);//IsCanceled    4

   
    let DateTime = jQuery('#inputRepDateTime').val();
    argument.push(DateTime);//DateTime     5

    var Notes = standardDiv.find('#textareaRepNotes').val();
    argument.push(Notes);//Notes     6
    
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (event === 'Insert') {
        srv = "/iServices/Core/Cnt/Contact_Reps.asmx/iCnt_Contact_Reps_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Reps.asmx/iCnt_Contact_Reps_Sp_Upd";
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
                if (event === 'Insert') ShowNewContact_Rep(response.d);
                else UpdateContact_RepRow(response.d);
                clearRepForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Rep(result) {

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
        var RepQID = row["RepQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        var RepQID_Name = row["RepQID_Name"];
        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + RepQID + '-Reptr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + RepQID + '-RepQID_NameField">' + RepQID_Name + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + RepQID + '" onclick="Contact_Reps_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addReps-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + RepQID + '" onclick="Contact_Reps_View(' + "'DeleteCick'" + ', this.name);" data-target="#delRepsModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Rep').prepend(newrowdetails);

}

function UpdateContact_RepRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    var ContactQID = row["ContactQID"];
    var RepQID = row["RepQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var RepQID_Name = row["RepQID_Name"];
    var UpdRow = jQuery('#' + ContactQID + '-' + RepQID + '-Reptr');
    UpdRow.find('#' + ContactQID + '-' + RepQID + '-RepQID_NameField').text(RepQID_Name);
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
    var RepQID = $('#inputhiddenContact_Rep').val();

    var keysArgu = [ContactQID, RepQID];

    let Key1St = keysArgu[0];
    let Key2Nd= keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Reps]';
    langArgu.push(ObjectName);//RepQID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNotes = langDiv.find('#textareaRepNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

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
                jQuery('#' + ContactQID + '-' + RepQID + '-Reptr').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

//Delete
function Contact_Reps_Delete() {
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
    let RepQID = $('#inputhiddenContact_Rep').val();


    argument.push(ContactQID);//ContactQID 
    argument.push(RepQID);//RepQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Reps.asmx/iCnt_Contact_Reps_Sp_Del";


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
                $('#inputhiddenContact_Rep').val('');
                jQuery('#' + ContactQID + '-' + RepQID + '-Reptr').remove();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Rep(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let RepQID = row["RepQID"];
    $('#inputhiddenContact_Rep').val(RepQID);

}

//Qry
function Contact_Reps_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_RepsLoad").removeClass(["d-none"]);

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
    argument.push('');//RepQID 
    let Top = 'Top ' + jQuery('#inputTopReps').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchReps').val();
    argument.push("%" + Keyword + "%");//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Reps.asmx/iCnt_Contact_Reps_Sp_Qry";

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
                ShowContact_RepResults(response.d);
                ShowContact_Rep(response.d);
                $("#Contact_RepsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_RepResults(result) {

    var rows = JSON.parse(result);

    var Records = jQuery('#btnRecordsNoReps').html();
    jQuery('#btnRecordsNoReps').html('');
    var Result = jQuery('#btnResultOfRecordsReps').html();
    jQuery('#btnResultOfRecordsReps').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNoReps').append(tRecords);
    $('#btnResultOfRecordsReps').append(tResult);

}

function ShowContact_Rep(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Rep').html('');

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
        var RepQID = row["RepQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        var RepQID_Name = row["RepQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + RepQID + '-Reptr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + RepQID + '-RepQID_NameField">' + RepQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + RepQID + '" onclick="Contact_Reps_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addReps-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + RepQID + '" onclick="Contact_Reps_View(' + "'DeleteCick'" + ', this.name);" data-target="#delRepsModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Rep').append(rowdetails);

}

//View
function Contact_Reps_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let RepQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(RepQID);//RepQID  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Reps.asmx/iCnt_Contact_Reps_Sp_Qry";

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
                    ViewContact_Rep(response.d);
                    ViewRepSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Rep(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ViewContact_Rep(result) {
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
    var RepQID = row["RepQID"];
    var IsCanceled = row["IsCanceled"];
    var DateTime = row["DateTime"];
    var Notes = row["Notes"];
    var iAccountQID = row["iAccountQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var RepQID_Name = row["RepQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Rep').val(RepQID);

    //basicReptab   
    if (IsCanceled === true || IsCanceled === 'True')
        $("#checkboxRepIsCanceled").prop("checked", true);
    else
        $("#checkboxRepIsCanceled").prop("checked", false);
   
    $("#inputRepDateTime").val(DateTime);
    $("#inputRepDateTime").on('dp.change', function (e) {
        $(this).val(DateTime);
    });

    var standardDiv = jQuery('#DataRepTabStandard');
    standardDiv.find('#textareaRepNotes').val(Notes);
   
    //systemtab
    jQuery('#labelRepQID').text(RepQID);    
    //trackingtab
    jQuery('#labelRepiAccountQID').text(iAccountQID);
    jQuery('#labelRepiEntry').text(iEntry);
    jQuery('#labelRepiEntryTime').text(iEntryTime);
    jQuery('#labelRepiEntrySystem').text(iEntrySystem);
    jQuery('#labelRepiEntryDevice').text(iEntryDevice);
    jQuery('#labelRepiModify').text(iModify);
    jQuery('#labelRepiModifyTime').text(iModifyTime);
    jQuery('#labelRepiModifySystem').text(iModifySystem);
    jQuery('#labelRepiModifyDevice').text(iModifyDevice);

}

function ViewRepSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var RepQID = row["RepQID"];
    var RepQID_Name = row["RepQID_Name"];
                    
            let repsoption = '<optgroup id="optgroupSelectedrepsoptions" label="Selected Rep">\n';
            repsoption += '<option value="' + RepQID + '">' + RepQID_Name + '</option>\n';
    repsoption += '</optgroup>';
    jQuery('#SelectRep').prepend(repsoption);
            jQuery('#SelectRep').val(RepQID);
            $("#SelectRep").select2().on('select2:select', function (evt) {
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

    let ContactQID = jQuery('#SelectContact').val();
    let RepQID = $('#inputhiddenContact_Rep').val();
    let ObjectName = '[iCnt].[Contact_Reps]';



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

        if (ColumnName === 'Notes')
            langDiv.find('#textareaRepNotes').val(DataText);
    }


}

//Clear
function clearRepForm() {
    $("#checkboxRepIsCanceled").prop("checked", false);
    jQuery('#inputRepDateTime').val('');

    jQuery('#SelectRep').val('');
    $("#SelectRep").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedrepsoptions").remove();
    
    var standardDiv = jQuery('#DataRepTabStandard');
    standardDiv.find('#textareaRepNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#textareaRepNotes').val('');

    }
    $('#inputhiddenContact_Rep').val('');
}
