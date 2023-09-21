//Save
function Contact_Relatives_Save() {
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
    let RelativeQID = jQuery('#SelectRelative').val();
    let event = '';

    if ($('#inputhiddenContact_Relative').val() === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push(RelativeQID);//RelativeQID   1
        event = 'Insert';
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(RelativeQID);//RelativeQID  2
        argument.push(RelativeQID);//RelativeQIDOld 3
        event = 'Update';
    }
    var standardDiv = jQuery('#RelativeDataTabStandard');
    

    let FamilyTieQID = jQuery('#SelectFamilyTie').val();
    argument.push(FamilyTieQID); //FamilyTieQID 4

    let Kinship = jQuery('#inputKinship').val();
    argument.push(Kinship);//Kinship    5

    var Notes = standardDiv.find('#textareaRelativeNotes').val();
    argument.push(Notes);//Notes     6

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (event === 'Update') {
        srv = "/iServices/Core/Cnt/Contact_Relatives.asmx/iCnt_Contact_Relatives_Sp_Upd";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Relatives.asmx/iCnt_Contact_Relatives_Sp_Ins";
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
                if (event === 'Update')  UpdateContact_RelativeRow(response.d);
                else ShowNewContact_Relative(response.d);
                saveTableLocalizations(response.d);
                clearRelativeForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Relative(result) {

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
        var RelativeQID = row["RelativeQID"];
        var FamilyTieQID = row["FamilyTieQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        var RelativeQID_Name = row["RelativeQID_Name"];
        var FamilyTieQID_Name = row["FamilyTieQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + RelativeQID + '-Relativetr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + RelativeQID + '-RelativeQID_NameField">' + RelativeQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + RelativeQID + '-FamilyTieQID_NameField">' + FamilyTieQID_Name + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + RelativeQID + '" onclick="Contact_Relatives_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addRelatives-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + RelativeQID + '" onclick="Contact_Relatives_View(' + "'DeleteCick'" + ', this.name);" data-target="#delRelativesModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Relative').prepend(newrowdetails);

}

function UpdateContact_RelativeRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }


    var row = rows.iData[0];

    var ContactQID = row["ContactQID"];
    var RelativeQID = row["RelativeQID"];
    var FamilyTieQID = row["FamilyTieQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var RelativeQID_Name = row["RelativeQID_Name"];
    var FamilyTieQID_Name = row["FamilyTieQID_Name"];
    var UpdRow = jQuery('#' + ContactQID + '-' + RelativeQID + '-Relativetr');


    UpdRow.find('#' + ContactQID + '-' + RelativeQID + '-RelativeQID_NameField').text(RelativeQID_Name);
    UpdRow.find('#' + ContactQID + '-' + RelativeQID + '-FamilyTieQID_NameField').text(FamilyTieQID_Name);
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
    var RelativeQID = $('#inputhiddenContact_Relative').val();

    var keysArgu = [ContactQID, RelativeQID];

    let Key1St = keysArgu[0];
    let Key2Nd= keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Relatives]';
    langArgu.push(ObjectName);//RelativeQID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNotes = langDiv.find('#textareaRelativeNotes').val();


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
function Contact_Relatives_Delete() {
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
    let RelativeQID = $('#inputhiddenContact_Relative').val();


    argument.push(ContactQID);//ContactQID 
    argument.push(RelativeQID);//RelativeQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Relatives.asmx/iCnt_Contact_Relatives_Sp_Del";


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
                $('#inputhiddenContact_Relative').val('');
                jQuery('#' + ContactQID + '-' + RelativeQID + '-Relativetr').remove();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Relative(result) {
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
    let RelativeQID = row["RelativeQID"];
    $('#inputhiddenContact_Relative').val(RelativeQID);

}

//Qry
function Contact_Relatives_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#divContact_DetailssLoad").removeClass(["d-none"]);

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
    argument.push('');//RelativeQID 
    argument.push('');//FamilyTieQID 
    let Top = 'Top ' + jQuery('#inputTopRelatives').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchRelatives').val();
    argument.push("%" + Keyword + "%");//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Relatives.asmx/iCnt_Contact_Relatives_Sp_Qry";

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
                ShowContact_RelativeResults(response.d);
                ShowContact_Relative(response.d);
                $("#divContact_DetailssLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_RelativeResults(result) {

    var rows = JSON.parse(result);

    var Records = jQuery('#btnRecordsNoRelatives').html();
    jQuery('#btnRecordsNoRelatives').html('');
    var Result = jQuery('#btnResultOfRecordsRelatives').html();
    jQuery('#btnResultOfRecordsRelatives').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNoRelatives').append(tRecords);
    $('#btnResultOfRecordsRelatives').append(tResult);

}

function ShowContact_Relative(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Relative').html('');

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
        var RelativeQID = row["RelativeQID"];
        var FamilyTieQID = row["FamilyTieQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        var RelativeQID_Name = row["RelativeQID_Name"];
        var FamilyTieQID_Name = row["FamilyTieQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + RelativeQID + '-Relativetr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + RelativeQID + '-RelativeQID_NameField">' + RelativeQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + RelativeQID + '-FamilyTieQID_NameField">' + FamilyTieQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + RelativeQID + '" onclick="Contact_Relatives_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addRelatives-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + RelativeQID + '" onclick="Contact_Relatives_View(' + "'DeleteCick'" + ', this.name);" data-target="#delRelativesModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Relative').append(rowdetails);

}

//View
function Contact_Relatives_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let RelativeQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(RelativeQID);//RelativeQID
    argument.push('');//FamilyTieQID    
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Relatives.asmx/iCnt_Contact_Relatives_Sp_Qry";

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
                    ViewContact_Relative(response.d);
                    ViewRelativeSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Relative(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ViewContact_Relative(result) {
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
    var RelativeQID = row["RelativeQID"];
    var FamilyTieQID = row["FamilyTieQID"];
    var Kinship = row["Kinship"];
    var Notes = row["Notes"];
    var iAccountQID = row["iAccountQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var RelativeQID_Name = row["RelativeQID_Name"];
    var FamilyTieQID_Name = row["FamilyTieQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Relative').val(RelativeQID);    

    var standardDiv = jQuery('#RelativeDataTabStandard');
    var basicDiv = jQuery('#basicRelativestab');

    //basicRelativestab   
    basicDiv.find('#inputKinship').val(Kinship); 
    standardDiv.find('#textareaRelativeNotes').val(Notes);
   
    //systemtab
    jQuery('#labelRelativeQID').text(RelativeQID);
    jQuery('#labelFamilyTieQID').text(FamilyTieQID);
    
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

function ViewRelativeSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var RelativeQID = row["RelativeQID"];
    var RelativeQID_Name = row["RelativeQID_Name"];
    var FamilyTieQID = row["FamilyTieQID"];
    var FamilyTieQID_Name = row["FamilyTieQID_Name"];
           
            let relativesoption = '<optgroup id="optgroupSelectedrelativesoptions" label="Selected Relative">\n';
            relativesoption += '<option value="' + RelativeQID + '">' + RelativeQID_Name + '</option>\n';
            relativesoption += '</optgroup>';
            jQuery('#SelectRelative').prepend(relativesoption);
            jQuery('#SelectRelative').val(RelativeQID);
            $("#SelectRelative").select2().on('select2:select', function (evt) {
                $(this).attr("title", $(this).val());
            });
    
            let familyTiesoption = '<optgroup id="optgroupSelectedfamilyTiesoptions" label="Selected Family Tie">\n';
            familyTiesoption += '<option value="' + FamilyTieQID + '">' + FamilyTieQID_Name + '</option>\n';
            familyTiesoption += '</optgroup>';
            jQuery('#SelectFamilyTie').prepend(familyTiesoption);
            jQuery('#SelectFamilyTie').val(FamilyTieQID);
            $("#SelectFamilyTie").select2().on('select2:select', function (evt) {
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
    let RelativeQID = $('#inputhiddenContact_Relative').val();
    let ObjectName = '[iCnt].[Contact_Relatives]';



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
            langDiv.find('#textareaRelativeNotes').val(DataText);
    }


}

//Clear
function clearRelativeForm() {
    var basicDataDiv = jQuery('#basicRelativestab');
    basicDataDiv.find('#inputKinship').val(''); 
        
    jQuery('#SelectRelative').val('');
    $("#SelectRelative").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedrelativesoptions").remove();
   
    jQuery('#SelectFamilyTie').val('');
    $("#SelectFamilyTie").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedfamilyTiesoptions").remove();
         
    var standardDiv = jQuery('#RelativeDataTabStandard');
    standardDiv.find('#textareaRelativeNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#textareaRelativeNotes').val('');

    }
    $('#inputhiddenContact_Relative').val('');
}
