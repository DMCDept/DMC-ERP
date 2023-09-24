//Save
function Contact_Skills_Save() {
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
    let SkillQID = jQuery('#SelectSkill').val();
    let event = '';

    if ($('#inputhiddenContact_Skill').val() === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push(SkillQID);//SkillQID   1
        event = 'Insert';
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(SkillQID);//SkillQID  2
        argument.push(SkillQID);//SkillQIDOld 3
        event = 'Update';
    }

    let Value = jQuery('#inputSkillValue').val();
    argument.push(Value);//Value    4

    let LastDateOfApply = jQuery('#inputSkillLastDateOfApply').val();
    argument.push(LastDateOfApply);//LastDateOfApply        5

    var standardDiv = jQuery('#DataTabSkillStandard');
  
    var Notes = standardDiv.find('#textareaSkillNotes').val();
    argument.push(Notes);//Notes     6
        
    argument.push('');//iModify     7

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (event === 'Insert') {
        srv = "/iServices/Core/Cnt/Contact_Skills.asmx/iCnt_Contact_Skills_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Skills.asmx/iCnt_Contact_Skills_Sp_Upd";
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
                if (event === 'Insert') ShowNewContact_Skill(response.d);
                else UpdateContact_SkillRow(response.d);
                clearSkillForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Skill(result) {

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
        var SkillQID = row["SkillQID"];
        var LastDateOfApply = row["LastDateOfApply"];
        var SkillQID_Name = row["SkillQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + SkillQID + '-Skilltr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SkillQID + '-SkillQID_NameField">' + SkillQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SkillQID + '-SkillLastDateOfApplyField">' + LastDateOfApply + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SkillQID + '" onclick="Contact_Skills_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addSkill-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SkillQID + '" onclick="Contact_Skills_View(' + "'DeleteCick'" + ', this.name);" data-target="#delSkillModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Skill').prepend(newrowdetails);

}

function UpdateContact_SkillRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    var ContactQID = row["ContactQID"];
    var SkillQID = row["SkillQID"];
    var LastDateOfApply = row["LastDateOfApply"];
    var SkillQID_Name = row["SkillQID_Name"];

    var UpdRow = jQuery('#' + ContactQID + '-' + SkillQID + '-Skilltr');
    
    UpdRow.find('#' + ContactQID + '-' + SkillQID + '-SkillQID_NameField').text(SkillQID_Name);
    UpdRow.find('#' + ContactQID + '-' + SkillQID + '-SkillLastDateOfApplyField').text(LastDateOfApply);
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
    var SkillQID = $('#inputhiddenContact_Skill').val();

    var keysArgu = [ContactQID, SkillQID];

    let Key1St = keysArgu[0];
    let Key2Nd= keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Skills]';
    langArgu.push(ObjectName);//SkillQID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNotes = langDiv.find('#textareaSkillNotes').val();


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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

//Delete
function Contact_Skills_Delete() {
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
    let SkillQID = $('#inputhiddenContact_Skill').val();


    argument.push(ContactQID);//ContactQID 
    argument.push(SkillQID);//SkillQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Skills.asmx/iCnt_Contact_Skills_Sp_Del";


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
                jQuery('#' + ContactQID + '-' + SkillQID + '-Skilltr').remove();
                $('#inputhiddenContact_Skill').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Skill(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    var SkillQID = row["SkillQID"];
    $('#inputhiddenContact_Skill').val(SkillQID);

}

//Qry
function Contact_Skills_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_SkillsLoad").removeClass(["d-none"]);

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
    argument.push('');//SkillQID 
    let Top = 'Top ' + jQuery('#inputTopSkills').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = '%' + jQuery('#inputSearchSkills').val() + '%';
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Skills.asmx/iCnt_Contact_Skills_Sp_Qry";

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
                ShowContact_SkillResults(response.d);
                ShowContact_Skill(response.d);
                $("#Contact_SkillsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_SkillResults(result) {

    var rows = JSON.parse(result);

    var Records = jQuery('#btnRecordsNoSkills').html();
    jQuery('#btnRecordsNoSkills').html('');
    var Result = jQuery('#btnResultOfRecordsSkills').html();
    jQuery('#btnResultOfRecordsSkills').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNoSkills').append(tRecords);
    $('#btnResultOfRecordsSkills').append(tResult);

}

function ShowContact_Skill(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Skill').html('');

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
        var SkillQID = row["SkillQID"];
        var LastDateOfApply = row["LastDateOfApply"];
        var SkillQID_Name = row["SkillQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + SkillQID + '-Skilltr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SkillQID + '-SkillQID_NameField">' + SkillQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SkillQID + '-SkillLastDateOfApplyField">' + LastDateOfApply + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SkillQID + '" onclick="Contact_Skills_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addSkill-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SkillQID + '" onclick="Contact_Skills_View(' + "'DeleteCick'" + ', this.name);" data-target="#delSkillModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Skill').append(rowdetails);

}


//View
function Contact_Skills_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let SkillQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(SkillQID);//SkillQID
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Skills.asmx/iCnt_Contact_Skills_Sp_Qry";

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
                    ViewContact_Skill(response.d);
                    ViewSkillSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Skill(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ViewContact_Skill(result) {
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
    var SkillQID = row["SkillQID"];
    var Value = row["Value"];
    var LastDateOfApply = row["LastDateOfApply"];
    var Notes = row["Notes"];
    var iAccountQID = row["iAccountQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var SkillQID_Name = row["SkillQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Skill').val(SkillQID);
    $('#inputhiddenContactName').val(ContactQID_Name);
    $('#inputhiddenSkillName').val(SkillQID_Name);
    

    var standardDiv = jQuery('#DataTabSkillStandard');
    var basicDiv = jQuery('#basicSkilltab');

    //basicSkilltab   
    basicDiv.find('#inputSkillValue').val(Value); 
    standardDiv.find('#textareaSkillNotes').val(Notes);

    $("#inputSkillLastDateOfApply").val(LastDateOfApply);
    $("#inputSkillLastDateOfApply").on('dp.change', function (e) {
        $(this).val(DateTime);
    });

    //systemtab
    jQuery('#labelSkillQID').text(SkillQID);
    
    //trackingtab
    jQuery('#labelSkilliEntry').text(iEntry);
    jQuery('#labelSkilliEntryTime').text(iEntryTime);
    jQuery('#labelSkilliEntrySystem').text(iEntrySystem);
    jQuery('#labelSkilliEntryDevice').text(iEntryDevice);
    jQuery('#labelSkilliModify').text(iModify);
    jQuery('#labelSkilliModifyTime').text(iModifyTime);
    jQuery('#labelSkilliModifySystem').text(iModifySystem);
    jQuery('#labelSkilliModifyDevice').text(iModifyDevice);

}

function ViewSkillSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var SkillQID = row["SkillQID"];
    var SkillQID_Name = row["SkillQID_Name"];

            let Skillsoption = '<optgroup id="optgroupSelectedSkillsoptions" label="Selected Skill">\n';
            Skillsoption += '<option value="' + SkillQID + '">' + SkillQID_Name + '</option>\n';
            Skillsoption += '</optgroup>';
            jQuery('#SelectSkill').append(Skillsoption);
            jQuery('#SelectSkill').val(SkillQID);
            $("#SelectSkill").select2().on('select2:select', function (evt) {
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
    let SkillQID = $('#inputhiddenContact_Skill').val();
    let ObjectName = '[iCnt].[Contact_Skills]';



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
            langDiv.find('#textareaSkillNotes').val(DataText);
    }


}

//Clear
function clearSkillForm() {
    jQuery('#inputSkillValue').val(''); 
    jQuery('#inputSkillLastDateOfApply').val('');
      
    jQuery('#SelectSkill').val('');
    $("#SelectSkill").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedSkillsoption").remove();   
         
    var standardDiv = jQuery('#DataTabSkillStandard');
    standardDiv.find('#textareaSkillNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#textareaSkillNotes').val('');

    }
    $('#inputhiddenContact_Skill').val('');
}
