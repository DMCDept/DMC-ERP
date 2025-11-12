jQuery(window).ready(
    function () {
        InitTask_Milestones();
    }
);

// #region Start Task_Milestones_Qry 4 References
function Task_Milestones_Qry() {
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
    let TaskQID = getTaskQID();

    argument.push(TaskQID);//iQID
    argument.push('');//iQID
    argument.push('');//iQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();

    argument.push(Keyword);//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Milestones.asmx/Task_Milestones_Sp_Qry"; //Start Page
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
                ShowTask_Milestones(response.d);
                ShowTask_MilestonesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTask_Milestones", "before");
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
    argument.push('');//iQID
    argument.push('');//iQID

    jQuery('#inputTop').val('100');
    argument.push('');//Top

    argument.push('');//Where
    jQuery('#inputSearch').val('');

    argument.push('');//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Milestones.asmx/Task_Milestones_Sp_Qry";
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
                ShowTask_Milestones(response.d);
                ShowTask_MilestonesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTask_Milestones", "before");
            }
        });


}
// #endregion

// #region ShowTask_Milestones(result) 2 References
function ShowTask_Milestones(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTask_Milestones').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var TaskQID = row["TaskQID"];
        var SID = row["SID"];
        var TaskQID_Name = row["TaskQID_Name"];
        var Description = row["Description"];
        var Notes = row["Notes"];
        var InChargeQID = row["InChargeQID"];
        var InChargeQID_Name = row["InChargeQID_Name"];
        var Start = row["Start"];
        var End = row["End"];
        var Canceled = row["Canceled"];
        var Finished = row["Finished"];


        rowdetails += '<tr class="align-content-center" id="' + TaskQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TaskQID + '-iUIDField">' + TaskQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TaskQID + 'Name-Field">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TaskQID + '-DescriptionField">' + Notes + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TaskQID + '-StartDateField">' + InChargeQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TaskQID + '-PlannedTimeField">' + Start + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TaskQID + '-DatePartField">' + End + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TaskQID + '-OwnerQID_NameField">' + Canceled + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TaskQID + '-OwnerQID_NameField">' + Finished + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + TaskQID + ';' + SID + ';' + InChargeQID + '" onclick="Task_Milestones_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //  end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTask_Milestones').append(rowdetails);

}
// #endregion

// #region ShowTask_MilestonesResults(result) 2 References
function ShowTask_MilestonesResults(result) {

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
        saveTask_Milestones();
    }
    else {
        Task_Milestones_update();
    }
}
// #endregion

// #region Task_Milestones_View(event, iQID) 0 Refereces
function Task_Milestones_View(event, arg) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argu = arg.split(';');
    var TaskQID = argu[0];
    var SID = argu[1];
    var InChargeQID = argu[2];

    var argument = [];

    argument.push(TaskQID);//iQID
    argument.push(SID);//iQID
    argument.push(InChargeQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Milestones.asmx/Task_Milestones_Sp_Qry";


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
                    ViewTask_Milestones(response.d);
                }
                if (event === 'DeleteCick') {

                    Task_Milestones_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTask_Milestones", "before");
            }
        });


}
// #endregion

// #region ViewTask_Milestones(result) 1 Refrences
function ViewTask_Milestones(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let TaskQID = row["TaskQID"];
    let TaskQID_Name = row["TaskQID_Name"];
    let SID = row["SID"];
    let InChargeQID = row["InChargeQID"];
    let Description = row["Description"];
    let Notes = row["Notes"];
    let InChargeQID_Name = row["InChargeQID_Name"];
    let Priority = row["Priority"];
    let DatePart = row["DatePart"];
    let PlannedTime = row["PlannedTime"];
    let Start = row["Start"];
    let End = row["End"];

    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    jQuery('#inputSID').val(SID);
    jQuery('#inputDescription').val(Description);
    jQuery('#inputNotes').val(Notes);
    jQuery('#inputPlannedTime').val(PlannedTime);
    jQuery('#inputDatePart').val(DatePart);
    jQuery('#inputPriority').val(Priority);
    if (Start) {
        jQuery('#inputStart').val(Start);
    }

    if (End) {
        jQuery('#inputEnd').val(End);
    }

    if (TaskQID !== '') {
        jQuery('#selectTaskQID').html('');
        jQuery('#selectTaskQID').append('<option value="' + TaskQID + '">' + TaskQID_Name + '</option>');
        jQuery('#selectTaskQID').append('<option value="load">Load...</option>');
        $('#selectTaskQID').val($('#selectTaskQID option:first').val()).trigger('change');
        $('#selectTaskQID').val(TaskQID);//Edited

    }




    if (InChargeQID !== '') {
        jQuery('#selectInChargeQID').html('');
        jQuery('#selectInChargeQID').append('<option value="' + InChargeQID + '">' + InChargeQID_Name + '</option>');
        jQuery('#selectInChargeQID').append('<option value="load">Load...</option>');
        $('#selectInChargeQID').val($('#selectInChargeQID option:first').val()).trigger('change');
        $('#selectInChargeQID').val(InChargeQID);//Edited

    }



    jQuery('#labeliQID').text(TaskQID);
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

// #region insert Task_Milestones_Sp_Ins 1 Refrences
function saveTask_Milestones() {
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
    let TaskQID = jQuery('#selectTaskQID').val();
    argument.push(TaskQID); //TaskQID

    let SID = jQuery('#inputSID').val();
    argument.push(SID); //iUID


    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let Notes = jQuery('#inputNotes').val();
    argument.push(Notes); //Notes

    let InChargeQID = jQuery('#selectInChargeQID').val();
    argument.push(InChargeQID); //TaskQID

    let Priority = jQuery('#inputPriority').val();
    argument.push(Priority); //StartDate

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let PlannedTime = jQuery('#inputPlannedTime').val();
    argument.push(PlannedTime); //PlannedTime

    let Start = jQuery('#inputStart').val();
    argument.push(Start); //ContractDate

    let End = jQuery('#inputEnd').val();
    argument.push(End); //ContractDate

    let Canceled = false;
    argument.push(Canceled); //ContractDate

    let Finished = false;
    argument.push(Finished); //ContractDate


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Milestones.asmx/Task_Milestones_Sp_Ins";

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
                ShowNewTask_Milestones(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTask_Milestones", "before");
            }
        }
    );
}
// #endregion

// #region View after Insert ShowNewTask_Milestones(result) 1 Refrences From Insert
function ShowNewTask_Milestones(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTask_Milestones", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var TaskQID = row["TaskQID"];
        var TaskQID_Name = row["TaskQID_Name"];
        var Description = row["Description"];
        var Notes = row["Notes"];
        var InChargeQID = row["InChargeQID"];
        var InChargeQID_Name = row["InChargeQID_Name"];
        var Start = row["Start"];
        var End = row["End"];
        var Canceled = row["Canceled"];
        var Finished = row["Finished"];

        newrowdetails += '<tr class="align-content-center" id="' + TaskQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TaskQID + '-iUIDField">' + TaskQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TaskQID + 'Name-Field">' + Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TaskQID + '-DescriptionField">' + Notes + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TaskQID + '-StartDateField">' + InChargeQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TaskQID + '-PlannedTimeField">' + Start + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TaskQID + '-DatePartField">' + End + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TaskQID + '-OwnerQID_NameField">' + Canceled + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TaskQID + '-OwnerQID_NameField">' + Finished + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + TaskQID + ';' + SID + ';' + InChargeQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';


        newrowdetails += '</tr>';

    }

    $('#tbodyTask_Milestones').prepend(newrowdetails);

}
// #endregion

// #region update Task_Milestones_update() 1 Refrences
// #endregion

// #region Task_Milestones_delete(iQID) 1 References



// #endregion

// #region Clear (inputhiddeniQID) 1 Refrences From NewTask_Milestones()
function cleardata() {


    jQuery('#inputSID').val('');
    jQuery('#inputDescription').val('');
    jQuery('#inputNotes').val('');
    jQuery('#inputPlannedTime').val('');
    jQuery('#inputDatePart').val('');
    jQuery('#inputPriority').val('');
    jQuery('#inputStart').val('');
    jQuery('#inputEnd').val('');


    jQuery('#selectTaskQID').val('');





    jQuery('#selectInChargeQID').val('');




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

// #region init InitTask_Milestones() 1 Reference
function InitTask_Milestones() {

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
                Task_Milestones_Qry();
                Tasks_TaskMilestones_View();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
// #endregion

// #region NewTask_Milestones() Get Contants
function NewTask_Milestones() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    selectTaskCommands();
    selectInChargeCommands();

}
// #endregion

// #region selectOwnerCommands(action) iCnt_Contacts_Sp_Qry 2 Reference
function selectTaskCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadTaskQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadTaskQID").addClass(["d-none"]);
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
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Qry";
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
                initTaskCommands(response.d);
                $("#loadTaskQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectTaskQID", "after");
            }
        });


}
// #endregion

// #region initTaskCommands(result) TaskQID 1 Reference 
function initTaskCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupTaskQIDoption').empty();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectTaskQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupTaskQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupTaskQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let TaskQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Description = row["Description"];
        TaskQIDoption += '<option value="' + iQID + '">' + Description + '</option>\n';
    }
    jQuery('#selectTaskQID').append(TaskQIDoption);
    //$("#selectTaskQID").select2();
}
// #endregion

// #region selectTeamCommands(action) Teams_Sp_Qry 2 Reference


// #region selectStakeholdersCommands(action) Teams_Sp_Qry 2 Reference

function selectInChargeCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadInChargeQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadInChargeQID").addClass(["d-none"]);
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
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Qry";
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
                initInChargeCommands(response.d);
                $("#loadInChargeQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectInChargeQID", "after");
            }
        });


}
// #endregion

// #region initStakeholdersCommands(result) ManagerQID 1 Reference 
function initInChargeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupInChargeQIDoption').empty();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectInChargeQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupInChargeQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupInChargeQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ManagerQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        let iUID = row["iUID"];
        ManagerQIDoption += '<option value="' + iQID + '">' + iUID + ' - ' + ContactQID_Name + '</option>\n';
    }
    jQuery('#selectInChargeQID').append(ManagerQIDoption);
    //$("#selectInChargeQID").select2();
}

function CancelTask() {


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let TaskQID = jQuery('#selectTaskQID').val();
    let SID = jQuery('#inputSID').val();
    let InChargeQID = jQuery('#selectInChargeQID').val();

    argument.push(TaskQID);//iQID
    argument.push(SID);//iQID
    argument.push(InChargeQID);//iQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Milestones.asmx/Task_Milestones_Sp_Cancel";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            cache: "false",
            success: function (response) {
                cleardata();
                Task_Milestones_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTasks", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


}
function FinishTask() {


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let TaskQID = jQuery('#selectTaskQID').val();
    let SID = jQuery('#inputSID').val();
    let InChargeQID = jQuery('#selectInChargeQID').val();

    argument.push(TaskQID);//iQID
    argument.push(SID);//iQID
    argument.push(InChargeQID);//iQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Milestones.asmx/Task_Milestones_Sp_Finish";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            cache: "false",
            success: function (response) {
                cleardata();
                Task_Milestones_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTasks", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


}
function getTaskQID() {
    let urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("TaskQID"); // Extracts the TaskQID value
}

function Tasks_TaskMilestones_View() {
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
    let TaskQID = getTaskQID();
    argument.push(TaskQID);//iQID
    argument.push(''); //TypeQID
    argument.push(''); //CreatedByQID
    argument.push(''); //InChargeQID
    argument.push(''); //TeamQID
    argument.push(''); //ManagerQID
    argument.push(''); //ProjectQID
    argument.push(''); //StageQID
    argument.push(''); //TaskQID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Qry";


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
                ViewTasks_TaskMilestones(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


}
function ViewTasks_TaskMilestones(result) {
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
    let PlannedTime = row["PlannedTime"];
    let Description = row["Description"];
    let Notes = row["CreatedByNotes"];
    let DatePart = row["DatePart"];
    let InChargeQID = row["InChargeQID"];
    let InChargeQID_Name = row["InChargeQID_Name"];


    jQuery('#inputhiddeniQID').val(iQID);
    //jQuery('#inputhiddenTaskQID').val(TaskQID);
    jQuery('#inputFPlannedTime').val(PlannedTime);
    jQuery('#inputFDescription').val(Description);
    jQuery('#inputFNotes').val(Notes);


    jQuery('#inputFDatePart').val(DatePart);
    $("#inputFDatePart").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    if (iQID !== '') {
        jQuery('#selectTaskFQID').html('');
        jQuery('#selectTaskFQID').append('<option value="' + iQID + '">' + Description + '</option>');
        jQuery('#selectTaskFQID').append('<option value="load">Load...</option>');
        $('#selectTaskFQID').val($('#selectTaskFQID option:first').val()).trigger('change');
        $('#selectTaskFQID').val(iQID);//Edited

    }


    jQuery('#optgroupinChargeQIDoption').html('');
    jQuery('#inputhiddenInCharge').val(InChargeQID);

    jQuery('#optgroupinChargeQIDoption').prepend('<lable value="' + InChargeQID + '">' + InChargeQID_Name + '</lable>');




}

// #endregion

// #region selectCurrencyCommands(action) Currency_Sp_Qry 2 Reference
function saveFTask_Milestones() {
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
    let TaskQID = jQuery('#selectTaskFQID').val();
    argument.push(TaskQID); //TaskQID

    let SID = jQuery('#inputSID').val();
    argument.push(SID); //iUID


    let Description = jQuery('#inputFDescription').val();
    argument.push(Description); //Description

    let Notes = jQuery('#inputFNotes').val();
    argument.push(Notes); //Notes

    let InChargeQID = jQuery('#inputhiddenInCharge').val();
    argument.push(InChargeQID); //TaskQID

    let Priority = jQuery('#inputPriority').val();
    argument.push('1'); //StartDate

    let DatePart = jQuery('#inputFDatePart').val();
    argument.push(DatePart); //DatePart

    let PlannedTime = jQuery('#inputFPlannedTime').val();
    argument.push(PlannedTime); //PlannedTime

    let Start = jQuery('#inputStart').val();
    argument.push(''); //ContractDate

    let End = jQuery('#inputEnd').val();
    argument.push(''); //ContractDate

    let Canceled = false;
    argument.push(Canceled); //ContractDate

    let Finished = false;
    argument.push(Finished); //ContractDate


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Milestones.asmx/Task_Milestones_Sp_Ins";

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
                ShowNewTask_Milestones(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTask_Milestones", "before");
            }
        }
    );
}
