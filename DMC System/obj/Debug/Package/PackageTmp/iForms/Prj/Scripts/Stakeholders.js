jQuery(window).ready(
    function () {
        InitStakeholders();
    }
);

// #region Start Stakeholders_Qry 4 References
function Stakeholders_Qry() {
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
    argument.push('');//iQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();

    argument.push(Keyword);//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Qry"; //Start Page
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: "true",
            cache: "false",
            success: function (response) {
                ShowStakeholders(response.d);
                ShowStakeholdersResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divStakeholders", "before");
            }
        });


}
// #endregion

// #region Clear_Qry 4 References in Html
function clear_Qry() {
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
    argument.push('');//iQID

    jQuery('#inputTop').val('100');
    argument.push('');//Top

    argument.push('');//Where
    jQuery('#inputSearch').val('');

    argument.push('');//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Qry";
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
                ShowStakeholders(response.d);
                ShowStakeholdersResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divStakeholders", "before");
            }
        });


}
// #endregion

// #region ShowStakeholders(result) 2 References
function ShowStakeholders(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyStakeholders').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        var Title = row["Title"];
        var FromDate = row["FromDate"];
        var ToDate = row["ToDate"];
        var Rule = row["Rule"];
        var IsStoped = row["IsStoped"];
        var Note = row["Note"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + 'ContactQID_Name-Field">' + ContactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-TitleField">' + Title + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-FromDateField">' + FromDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ToDateField">' + ToDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-RuleField">' + Rule + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-isStopedField">' + IsStoped + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NoteField">' + Note + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Stakeholders_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Stakeholders_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //  end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyStakeholders').append(rowdetails);

}
// #endregion

// #region ShowStakeholdersResults(result) 2 References
function ShowStakeholdersResults(result) {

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
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
// #endregion

// #region Save insert or update (inputhiddeniQID) 2 Refereces
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveStakeholders();
    }
    else {
        Stakeholders_update();
    }
}
// #endregion

// #region Stakeholders_View(event, iQID) 0 Refereces
function Stakeholders_View(event, iQID) {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Qry";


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
                    ViewStakeholders(response.d);
                }
                if (event === 'DeleteCick') {

                    Stakeholders_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divStakeholders", "before");
            }
        });


}
// #endregion

// #region ViewStakeholders(result) 1 Refrences
function ViewStakeholders(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let ContactQID = row["ContactQID"];
    let ContactQID_Name = row["ContactQID_Name"];
    let Title = row["Title"];
    let FromDate = row["FromDate"];
    let ToDate = row["ToDate"];
    let Rule = row["Rule"];
    let IsStoped = row["IsStoped"];
    let Note = row["Note"];

    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    jQuery('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputTitle').val(Title);

    if (iQID !== '') {
        jQuery('#optgroupContactQIDoption').html('');
        jQuery('#optgroupContactQIDoption').append('<option value="' + iQID + '">' + ContactQID_Name + '</option>');
        
        $('#selectContactQID').val(iQID);//Edited
    }
    //basictab
    jQuery('#inputFromDate').val(FromDate);
    jQuery('#inputToDate').val(ToDate);
    jQuery('#inputRule').val(Rule);
    jQuery('#checkboxIsStoped').val(IsStoped);
    jQuery('#inputNote').val(Note);

    jQuery('#labeliQID').text(iQID);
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
// #endregion

// #region insert Stakeholders_Sp_Ins 1 Refrences
function saveStakeholders() {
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

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let ContactQID = jQuery('#selectContactQID').val();
    argument.push(ContactQID); //ContactQID

    let Title = jQuery('#inputTitle').val();
    argument.push(Title); //Title

    let FromDate = jQuery('#inputFromDate').val();
    argument.push(FromDate); //FromDate

    let ToDate = jQuery('#inputToDate').val();
    argument.push(ToDate); //iUID

    let Rule = jQuery('#inputRule').val();
    argument.push(Rule); //Rule

    let IsStoped = '';
    if ($("#checkboxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);

    let Note = jQuery('#inputNote').val();
    argument.push(Note); //Note
    

    
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Ins";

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
                ShowNewStakeholders(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divStakeholders", "before");
            }
        }
    );
}
// #endregion

// #region View after Insert ShowNewStakeholders(result) 1 Refrences From Insert
function ShowNewStakeholders(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divStakeholders", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var ContactQID = row["ContactQID"]
        var ContactQID_Name = row["ContactQID_Name"];
        var Title = row["Title"];
        var FromDate = row["FromDate"];
        var ToDate = row["ToDate"];
        var Rule = row["Rule"];
        var IsStoped = row["IsStoped"];
        var Note = row["Note"];

        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-TitleField">' + Title + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-FromDateField">' + FromDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ToDateField">' + ToDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-RuleField">' + Rule + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-IsStopedField">' + IsStoped + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NoteField">' + Note + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyStakeholders').prepend(newrowdetails);

}
// #endregion

// #region update Stakeholders_update() 1 Refrences
function Stakeholders_update() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = jQuery('#inputhiddeniQID').val();

    var argument = [];

    argument.push(iQID); //iQID 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID 1

    let ContactQID = jQuery('#selectContactQID').val();
    argument.push(ContactQID); //ContactQID 2

    let Title = jQuery('#inputTitle').val();
    argument.push(Title); //Title 3

    let FromDate = jQuery('#inputFromDate').val();
    argument.push(FromDate); //FromDate 4

    let ToDate = jQuery('#inputToDate').val();
    argument.push(ToDate); //iUID 5

    let Rule = jQuery('#inputRule').val();
    argument.push(Rule); //Rule 6

    let IsStoped = '';
    if ($("#checkboxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);

    let Note = jQuery('#inputNote').val();
    argument.push(Note); //Note 8


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Upd";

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
                Stakeholders_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divStakeholders", "before");
            }
        }
    );

}
// #endregion

// #region Stakeholders_delete(iQID) 1 References
function Stakeholders_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
// #endregion

// #region Stakeholders_Delete_Confirm() 1 Refrences
function Stakeholders_Delete_Confirm() {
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
    let iQID = $('#inputhiddeniQID').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Del";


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
                Stakeholders_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

// #endregion

// #region Clear (inputhiddeniQID) 1 Refrences From NewStakeholders()
function cleardata() {
    $('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputTitle').val('');
    jQuery('#inputContactQID').val('');
    jQuery('#inputFromDate').val('');
    jQuery('#inputToDate').val('');
    jQuery('#inputRule').val('');
    $("#checkboxIsStoped").prop("checked", false);
    jQuery('#inputNote').val('');

    //trackingtab
    jQuery('#labeliQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');
}
// #endregion

// #region init InitStakeholders() 1 Reference
function InitStakeholders() {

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
                Stakeholders_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
// #endregion

// #region NewStakeholders() Get Contants
function NewStakeholders() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    selectContactCommands();
}
// #endregion

// #region selectContactCommands(action) iCnt_Contacts_Sp_Qry 2 Reference
function selectContactCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadContactQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadContactQID").addClass(["d-none"]);
        return;
    }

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
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//TypeQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry";
    //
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
                $("#loadContactQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectContactQID", "after");
            }
        });


}
// #endregion

// #region initContactCommands(result) ContactQID 1 Reference 
function initContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupContactQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectContactQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupContactQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupContactQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ContactQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ContactQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupContactQIDoption').append(ContactQIDoption);
    $("#selectContactQID").val('');
}
// #endregion