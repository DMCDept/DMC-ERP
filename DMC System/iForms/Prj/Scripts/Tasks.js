jQuery(window).ready(
    function () {
        InitTasks();
    }
);

$("#inputDescription").change(function () {
    let Description = $(this).val();

    if (!faltyValue(Description)) {
        $("#inputDescription").removeClass(["is-invalid"]);
        $("#validationLbl").addClass(["d-none"]);
    } else {
        $("#inputDescription").addClass(["is-invalid"]);
        $("#validationLbl").removeClass(["d-none"]);
    }
});

// #region Start Tasks_Qry 4 References
function Tasks_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let filterByQID = $('#inputhiddenCreatedByQID').val();
    let where = '';

    let ownerFilter = +$('#selectTakOwnerFilter').val();
    let toDoFilter = +$('#selectToDoFilter').val();

    let CreatedByQID = '';
    let InChargeQID = '';
    let ManagerQID = '';
    if (filterByQID === '' || filterByQID === null) {
        return;
    }
    else {


        if (ownerFilter === 1) {//My Tasks
            InChargeQID = filterByQID;
        }
        else if (ownerFilter === 2) {//My Team Tasks
            ManagerQID = filterByQID;
        }
        else if (ownerFilter === 3) {//Task To Follow
            CreatedByQID = filterByQID;
        }

        if (toDoFilter === 1) {//To Do
            where = `([Start] IS NULL AND [End] IS NULL AND [Canceled] = 0 AND [Finished] = 0 or [Start] IS NOT NULL AND [End] IS NULL AND [Canceled] = 0 AND [Finished] = 0)`;
        }
        else if (toDoFilter === 2) {//Finished
            where = `[Start] IS NOT NULL AND [End] IS NOT NULL AND [Canceled] = 0 AND [Finished] = 1`;
        }
        else if (toDoFilter === 3) {//Not Finished
            where = `[Start] IS NOT NULL AND [End] IS NOT NULL AND [Canceled] = 0 AND [Finished] = 0 `;
        }
        else { where = ''; }
    }
    var argument = [];
    argument.push(''); //iQID
    argument.push(''); //TypeQID
    argument.push(CreatedByQID); //CreatedByQID
    argument.push(InChargeQID); //InChargeQID
    argument.push(''); //TeamQID
    argument.push(ManagerQID); //ManagerQID
    argument.push(''); //ProjectQID
    argument.push(''); //StageQID
    argument.push(''); //TaskQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push(where);//Where

    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword

    argument.push('ORDER BY iEntryTime DESC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Qry"; //Start Page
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
                ShowTasks(response.d);
                ShowTasksResults(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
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
    let filterByQID = $('#inputhiddenCreatedByQID').val();
    let where = '';

    let ownerFilter = +$('#selectTakOwnerFilter').val();
    let toDoFilter = +$('#selectToDoFilter').val();

    let CreatedByQID = '';
    let InChargeQID = '';
    let ManagerQID = '';
    if (filterByQID === '' || filterByQID === null) {
        return;
    }
    else {


        if (ownerFilter === 1) {//My Tasks
            InChargeQID = filterByQID;
        }
        else if (ownerFilter === 2) {//My Team Tasks
            ManagerQID = filterByQID;
        }
        else if (ownerFilter === 3) {//Task To Follow
            CreatedByQID = filterByQID;
        }

        if (toDoFilter === 1) {//To Do
            where = `([Start] IS NULL AND [End] IS NULL AND [Canceled] = 0 AND [Finished] = 0 or [Start] IS NOT NULL AND [End] IS NULL AND [Canceled] = 0 AND [Finished] = 0)`;
        }
        else if (toDoFilter === 2) {//Finished
            where = `[Start] IS NOT NULL AND [End] IS NOT NULL AND [Canceled] = 0 AND [Finished] = 1`;
        }
        else if (toDoFilter === 3) {//Not Finished
            where = `[Start] IS NOT NULL AND [End] IS NOT NULL AND [Canceled] = 0 AND [Finished] = 0 `;
        }
        else { where = ''; }
    }
    var argument = [];
    argument.push(''); //iQID
    argument.push(''); //TypeQID
    argument.push(CreatedByQID); //CreatedByQID
    argument.push(InChargeQID); //InChargeQID
    argument.push(''); //TeamQID
    argument.push(ManagerQID); //ManagerQID
    argument.push(''); //ProjectQID
    argument.push(''); //StageQID
    argument.push(''); //TaskQID

    jQuery('#inputTop').val('100');
    argument.push('');//Top

    argument.push(where);//Where
    jQuery('#inputSearch').val('');

    argument.push('');//Keyword

    argument.push('');//Order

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
                ShowTasks(response.d);
                ShowTasksResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


}
// #endregion

// #region ShowTasks(result) 2 References
function ShowTasks(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTasks').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let TypeQID = row["TypeQID"];
        let TypeQID_Name = row["TypeQID_Name"];
        let Status = row["Status"];
        let CreatedByQID = row["CreatedByQID"];
        let CreatedByQID_Name = row["CreatedByQID_Name"];
        let CreatedByNotes = row["CreatedByNotes"];
        let Description = row["Description"];
        let StartDateTime = row["StartDateTime"];
        let PlannedTime = row["PlannedTime"];
        let DatePart = row["DatePart"];
        let Start = row["Start"];
        let End = row["End"];
        let InChargeQID = row["InChargeQID"];
        let InChargeQID_Name = row["InChargeQID_Name"];
        let InChargeNotes = row["InChargeNotes"];
        let TeamQID = row["TeamQID"];
        let ManagerQID = row["ManagerQID"];
        let ManagerNotes = row["ManagerNotes"];
        let ProjectQID = row["ProjectQID"];
        let Name = row["Name"];
        let StageQID = row["StageQID"];
        let Canceled = row["Canceled"];
        let Finished = row["Finished"];
        let Cost = row["Cost"];
        let TaskQID = row["TaskQID"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '/tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + 'StatusField">' + Status + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-CreatedByQID_NameField">' + CreatedByQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-InChargeQID_NameField">' + InChargeQID_Name + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Tasks_View(' + "'ViewCick'" + ', this.name); " data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" id ="Delete_Button" name="' + iQID + '" onclick="Tasks_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //  end table row
        rowdetails += '</td>'; 

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTasks').append(rowdetails);


    $("#inputSearch").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $('.align-content-center').filter(
            function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
        });
    });
    

}
// #endregion

// #region ShowTasksResults(result) 2 References
function ShowTasksResults(result) {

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
    let iQID = jQuery('#inputhiddeniQID').val();
    let Description = $("#inputDescription").val();

    if (faltyValue(Description)) {
        $('#addDefModal-tabs li:first-child a').tab('show');
        $("#inputDescription").addClass(["is-invalid"]);
        $("#validationLbl").removeClass(["d-none"]);
        return;
    }


    if (faltyValue(iQID)) {
        saveTasks();
    }
    else {
        Tasks_update();
    }

    $('.bs-addDef-modal-lg').modal('hide');
}
// #endregion

// #region Tasks_View(event, iQID) 0 Refereces
function Tasks_View(event, iQID) {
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
                if (event === 'ViewCick') {
                    ViewTasks(response.d);
                    check();
                    TaskFollowersQry();
                }
                if (event === 'DeleteCick') {

                    Tasks_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


}
// #endregion

function formatDateForInput(dateValue) {
    if (!dateValue) return '';

    const d = new Date(dateValue);
    const month = ('0' + (d.getMonth() + 1)).slice(-2);
    const day = ('0' + d.getDate()).slice(-2);
    const year = d.getFullYear();

    return `${year}-${month}-${day}`;
}

// #region ViewTasks(result) 1 Refrences
function ViewTasks(result) {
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
    let TypeQID = row["TypeQID"];
    let TypeQID_Name = row["TypeQID_Name"];
    let Status = row["Status"];
    let Lifetime = row["Lifetime"];
    let PlannedDate = row["PlannedDate"];
    let Delayed = row["Delayed"];
    let CreatedByQID = row["CreatedByQID"];
    let CreatedByQID_Name = row["CreatedByQID_Name"];
    let CreatedByNotes = row["CreatedByNotes"];
    let Description = row["Description"];
    let StartDateTime = row["StartDateTime"];
    let PlannedTime = row["PlannedTime"];
    let DatePart = row["DatePart"];
    let Start = row["Start"];
    let End = row["End"];
    let InChargeQID = row["InChargeQID"];
    let InChargeQID_Name = row["InChargeQID_Name"];
    let InChargeNotes = row["InChargeNotes"];
    let TeamQID = row["TeamQID"];
    let TeamQID_Name = row["TeamQID_Name"];
    let ManagerQID = row["ManagerQID"];
    let ManagerQID_Name = row["ManagerQID_Name"];
    let ManagerNotes = row["ManagerNotes"];
    let ProjectQID = row["ProjectQID"];
    let ProjectQID_Name = row["ProjectQID_Name"];
    let StageQID = row["StageQID"];
    let StageQID_Name = row["StageQID_Name"];
    let Canceled = row["Canceled"];
    let Finished = row["Finished"];
    let Cost = row["Cost"];
    let TaskQID = row["TaskQID"];
    let TaskQID_Description = row["TaskQID_Description"];
    let Reference = row["Reference"];
    let ReferenceDate = row["ReferenceDate"];
    let Priority = row["Priority"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];



    $('#ReferenceDate').prop('disabled', true)
    $('#Reference').prop('disabled', 'disabled')
    $('#Priority').prop('disabled', 'disabled')

    jQuery('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputStatus').html(Status);

    $('#fileUploadContianer').html('');
    $("#filesTab").removeClass(["disabled"]);

    let path = window.location.href.split('/');
    let ReferenceModule = path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe class="embed-responsive-item" src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${ReferenceModule}|,SourceQID1:|${iQID}|,SourceQID2:null,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${PlannedDate}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);

    if (jQuery('#inputStatus').html() === 'New')
    {
        $("#inputStatus").removeClass('btn-warning');
        $("#inputStatus").removeClass('btn-danger');
        $("#inputStatus").removeClass('btn-success');
        $("#inputStatus").addClass('btn-primary');
    }
    if (jQuery('#inputStatus').html() === 'In Progress') {
        $("#inputStatus").removeClass('btn-primary');
        $("#inputStatus").removeClass('btn-danger');
        $("#inputStatus").removeClass('btn-success');
        $("#inputStatus").addClass('btn-warning');
    }
    if (jQuery('#inputStatus').html() === 'Not Finished') {
        $("#inputStatus").removeClass('btn-primary');
        $("#inputStatus").removeClass('btn-warning');
        $("#inputStatus").removeClass('btn-success');
        $("#inputStatus").addClass('btn-danger');
    } if (jQuery('#inputStatus').html() === 'Finished') {
        $("#inputStatus").removeClass('btn-primary');
        $("#inputStatus").removeClass('btn-warning');
        $("#inputStatus").removeClass('btn-danger');
        $("#inputStatus").addClass('btn-success');
    }
    jQuery('#inputLifetime').html(Lifetime);

    //#region CountTime

    jQuery('#inputPlannedDate').html(PlannedDate);


    //#endregion

    jQuery('#inputDelayed').html(Delayed);

    if (Delayed > 0) {
        $("#inputDelayed").addClass('btn-danger');

    }
    else {
        $("#inputDelayed").removeClass('btn-danger')
    }

    //jQuery('#selectTypeQID').val(TypeQID);
    //$("#selectTypeQID").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});




    jQuery('#optgroupCreatedByQIDoption').html('');
    jQuery('#inputhiddenTaskCreator').val(CreatedByQID);

    jQuery('#optgroupCreatedByQIDoption').prepend('<lable value="' + CreatedByQID + '">' + CreatedByQID_Name + '</lable>');

    if (jQuery('#inputhiddenCreatedByQID').val() != CreatedByQID) {
        $('#inputCreatedByNotes').prop('disabled', 'disabled')
        $('#inputDescription').prop('disabled', 'disabled')
        $('#inputPlannedTime').prop('disabled', 'disabled')
        $('#selectTypeQID').prop('disabled', 'disabled')
        $('#selectTeamQID').prop('disabled', 'disabled')
        $('#selectTaskQID').prop('disabled', 'disabled')
        $('#inputInChargeNotes').prop('disabled', 'disabled')
        $('#selectProjectQID').prop('disabled', 'disabled')
        $('#selectStageQID').prop('disabled', 'disabled')
        $('#selectManagerQID').prop('disabled', 'disabled')
        $('#inputManagerNotes').prop('disabled', 'disabled')
        $('#selectInChargeQID').prop('disabled', 'disabled')
        $('#selectSourceEmployeeQID').prop('disabled', 'disabled')      
        $('#selectEmployeeQID').prop('disabled', 'disabled')
        $('#selectSourceLocationQID').prop('disabled', 'disabled')
        $('#selectLocationQID').prop('disabled', 'disabled')
        $('#selectSourceContactQID').prop('disabled', 'disabled')
        $('#selectContactQID').prop('disabled', 'disabled')
        $('#ReferenceDate').prop('disabled', 'disabled')
        $('#Reference').prop('disabled', 'disabled')
        $('#Priority').prop('disabled', 'disabled')
        $('#inputCanceled').prop('disabled', 'disabled');
        $('#inputFinished').prop('disabled', 'disabled');
        $('#inputStart').prop('disabled', 'disabled');
        $('#inputEnd').prop('disabled', 'disabled');
        $('#inputReferenceDate').prop('disabled', 'disabled')
        $('#inputReference').prop('disabled', 'disabled')
        $('#inputPriority').prop('disabled', 'disabled')

    }
    else
    {
        $('#inputCreatedByNotes').prop('disabled', false)
        $('#inputDescription').prop('disabled', false)
        $('#inputPlannedTime').prop('disabled', false)
        $('#selectTypeQID').prop('disabled', false)
        $('#selectTeamQID').prop('disabled', false)
        $('#selectTaskQID').prop('disabled', 'disabled')
        $('#inputInChargeNotes').prop('disabled', 'disabled')
        $('#selectProjectQID').prop('disabled', false)
        $('#selectStageQID').prop('disabled', 'disabled')
        $('#selectManagerQID').prop('disabled', false)
        $('#inputManagerNotes').prop('disabled', 'disabled')
        $('#selectInChargeQID').prop('disabled', false)
        $('#inputCanceled').prop('disabled', 'disabled');
        $('#inputFinished').prop('disabled', 'disabled');
        $('#inputStart').prop('disabled' , false);
        $('#inputEnd').prop('disabled', false);
        $('#selectSourceEmployeeQID').prop('disabled', 'disabled')
        $('#selectEmployeeQID').prop('disabled', 'disabled')
        $('#selectSourceLocationQID').prop('disabled', 'disabled')
        $('#selectLocationQID').prop('disabled', 'disabled')
        $('#selectSourceContactQID').prop('disabled', 'disabled')
        $('#selectContactQID').prop('disabled', 'disabled')
        $('#inputReferenceDate').prop('disabled', 'disabled')
        $('#inputReference').prop('disabled', 'disabled')
        $('#inputPriority').prop('disabled', 'disabled')


    }

    jQuery('#inputCreatedByNotes').val(CreatedByNotes);
    jQuery('#inputDescription').val(Description);

    if (!faltyValue(Description)) {
        $("#inputDescription").removeClass(["is-invalid"]);
        $("#validationLbl").addClass(["d-none"]);
    } else {
        $("#inputDescription").addClass(["is-invalid"]);
        $("#validationLbl").removeClass(["d-none"]);
    }

    jQuery('#inputStartDateTime').val(StartDateTime);
    jQuery('#inputReference').val(Reference);

    //jQuery('#inputReferenceDate').val(ReferenceDate);

    jQuery('#inputReferenceDate').val(formatDateForInput(ReferenceDate));

        
    jQuery('#inputPriority').val(Priority);
   // jQuery('#inputDatePart').val(DatePart);
    jQuery('#inputStart').val(Start);

    jQuery('#inputEnd').val(End);


    if (InChargeQID !== '') {
        jQuery('#selectInChargeQID').html('');
        jQuery('#selectInChargeQID').append('<option value="' + InChargeQID + '">' + InChargeQID_Name + '</option>');
        jQuery('#selectInChargeQID').append('<option value="load">Load...</option>');
        $('#selectInChargeQID').val($('#selectInChargeQID option:first').val()).trigger('change');
        $('#selectInChargeQID').val(InChargeQID);//Edited

    }

 


    if (DatePart !== '') {
        jQuery('#inputDatePart').html('');
        jQuery('#inputDatePart').append('<option value="' + DatePart + '">' + DatePart + '</option>');
        jQuery('#inputDatePart').append('<option value="load">Load...</option>');
        $('#inputDatePart').val($('#inputDatePart option:first').val()).trigger('change');
        $('#inputDatePart').val(DatePart);//Edited

    }

    if (TeamQID !== '') {
        jQuery('#selectTeamQID').html('');
        jQuery('#selectTeamQID').append('<option value="' + TeamQID + '">' + TeamQID_Name + '</option>');
        jQuery('#selectTeamQID').append('<option value="load">Load...</option>');
        $('#selectTeamQID').val($('#selectTeamQID option:first').val()).trigger('change');
        $('#selectTeamQID').val(TeamQID);//Edited

    }



    if (ProjectQID !== '') {
        jQuery('#selectProjectQID').html('');
        jQuery('#selectProjectQID').append('<option value="' + ProjectQID + '">' + ProjectQID_Name + '</option>');
        jQuery('#selectProjectQID').append('<option value="load">Load...</option>');
        $('#selectProjectQID').val($('#selectProjectQID option:first').val()).trigger('change');
        $('#selectProjectQID').val(ProjectQID);//Edited

    }

    //jQuery('#selectInChargeQID').val(InChargeQID);
    //$("#selectInChargeQID").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});

    //jQuery('#selectManagerQID').val(ManagerQID);
    //$("#selectManagerQID").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});



    if (ManagerQID !== '') {
        jQuery('#selectManagerQID').html('');
        jQuery('#selectManagerQID').append('<option value="' + ManagerQID + '">' + ManagerQID_Name + '</option>');
        jQuery('#selectManagerQID').append('<option value="load">Load...</option>');
        $('#selectManagerQID').val($('#selectManagerQID option:first').val()).trigger('change');
        $('#selectManagerQID').val(ManagerQID);//Edited
    }

    if (TypeQID !== '') {
        jQuery('#selectTypeQID').html('');
        jQuery('#selectTypeQID').append('<option value="' + TypeQID + '">' + TypeQID_Name + '</option>');
        jQuery('#selectTypeQID').append('<option value="load">Load...</option>');
        $('#selectTypeQID').val($('#selectTypeQID option:first').val()).trigger('change');
        $('#selectTypeQID').val(TypeQID);//Edited
    }


    if (jQuery('#inputhiddenCreatedByQID').val() === InChargeQID) {

        $('#inputCreatedByNotes').prop('disabled', 'disabled')
        $('#inputDescription').prop('disabled', 'disabled')
        $('#inputPlannedTime').prop('disabled', 'disabled')
        $('#selectTypeQID').prop('disabled', 'disabled')
        $('#selectTeamQID').prop('disabled', 'disabled')
        $('#selectTaskQID').prop('disabled', 'disabled')
        $('#inputInChargeNotes').prop('disabled', false)
        $('#selectProjectQID').prop('disabled', 'disabled')
        $('#selectStageQID').prop('disabled', 'disabled')
        $('#selectManagerQID').prop('disabled', 'disabled')
        $('#inputManagerNotes').prop('disabled', 'disabled')
        $('#selectInChargeQID').prop('disabled', 'disabled')
        $('#inputStart').prop('disabled', false);
        $('#inputEnd').prop('disabled', false);
        $('#selectSourceEmployeeQID').prop('disabled', 'disabled')
        $('#selectEmployeeQID').prop('disabled', 'disabled')
        $('#selectSourceLocationQID').prop('disabled', 'disabled')
        $('#selectLocationQID').prop('disabled', 'disabled')
        $('#selectSourceContactQID').prop('disabled', 'disabled')
        $('#selectContactQID').prop('disabled', 'disabled')
        $('#ReferenceDate').prop('disabled', 'disabled')
        $('#Reference').prop('disabled', 'disabled')
        $('#Priority').prop('disabled', 'disabled')
        $('#inputCanceled').prop('disabled', 'disabled');
        $('#inputFinished').prop('disabled', 'disabled');
    //    $('#inputStart').prop('disabled', 'disabled');
    //    $('#inputEnd').prop('disabled', 'disabled');
    }

    jQuery('#inputInChargeNotes').val(InChargeNotes);


    //jQuery('#selectTeamQID').val(TeamQID);
    //$("#selectTeamQID").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});


    //jQuery('#selectManagerQID').append('<option selected value="' + ManagerQID + '">' + ManagerQID_Name + '</option>');


    if (jQuery('#inputhiddenCreatedByQID').val() === ManagerQID) {
        $('#inputManagerNotes').prop('disabled', false)
        $('#inputCanceled').prop('disabled', false);
        $('#inputFinished').prop('disabled', false);

    }
    else {
        $('#inputCanceled').prop('disabled', 'disabled');
        $('#inputFinished').prop('disabled', 'disabled');
    }



    jQuery('#inputManagerNotes').val(ManagerNotes);



    jQuery('#selectProjectQID').val(ProjectQID);
    $("#selectProjectQID").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    jQuery('#selectStageQID').val(StageQID);
    $("#selectStageQID").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    jQuery('#selectTaskQID').val(TaskQID);
    $("#selectTaskQID").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    jQuery('#inputCanceled').val(Canceled);
    jQuery('#inputFinished').val(Finished);

    //basictab
    jQuery('#inputCost').val(Cost);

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


    if (jQuery('#inputhiddenCreatedByQID').val() != CreatedByQID && jQuery('#inputhiddenCreatedByQID').val() != InChargeQID && jQuery('#inputhiddenCreatedByQID').val() != ManagerQID)
    {
        $(".form-control").prop('disabled', 'disabled');

    }


}

// #endregion

// #region insert Tasks_Sp_Ins 1 Refrences
function saveTasks() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let CreatedByQID = jQuery('#inputhiddenCreatedByQID').val();
    var argument = [];

    argument.push(''); //iQID

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let TypeQID = jQuery('#selectTypeQID  option:selected').val();
    if (faltyValue(TypeQID))
        TypeQID = '';
    argument.push(TypeQID); //TypeQID

    argument.push(CreatedByQID); //CreatedByQID

    let CreatedByNotes = jQuery('#inputCreatedByNotes').val();
    argument.push(CreatedByNotes); //CreatedByNotes

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let StartDateTime = jQuery('#inputStartDateTime').val();
    argument.push(StartDateTime); //StartDateTime

    let PlannedTime = jQuery('#inputPlannedTime').val();
    argument.push(PlannedTime); //PlannedTime

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let Start = jQuery('#inputStart').val();
    argument.push(Start); //Start

    let End = jQuery('#inputEnd').val();
    argument.push(End); //End

    let InChargeQID = jQuery('#selectInChargeQID  option:selected').val();
    if (faltyValue(InChargeQID))
        InChargeQID = '';
    argument.push(InChargeQID); //InChargeQID

    let InChargeNotes = jQuery('#inputInChargeNotes').val();
    argument.push(InChargeNotes); //InChargeNotes

    let TeamQID = jQuery('#selectTeamQID  option:selected').val();
    if (faltyValue(TeamQID))
        TeamQID = '';
    argument.push(TeamQID); //TeamQID

    let ManagerQID = jQuery('#selectManagerQID  option:selected').val();
    if (faltyValue(ManagerQID))
        ManagerQID = '';
    argument.push(ManagerQID); //ManagerQID

    let ManagerNotes = jQuery('#inputManagerNotes').val();
    argument.push(ManagerNotes); //ManagerNotes

    let ProjectQID = jQuery('#selectProjectQID  option:selected').val();
    if (faltyValue(ProjectQID))
        ProjectQID = '';
    argument.push(ProjectQID); //ProjectQID

    let StageQID = jQuery('#selectStageQID  option:selected').val();
    if (faltyValue(StageQID))
        StageQID = '';
    argument.push(StageQID); //StageQID

    let Canceled = jQuery('#inputCanceled').val();
    argument.push(Canceled);

    let Finished = jQuery('#inputFinished').val();
    argument.push(Finished);

    let Cost = jQuery('#inputCost').val();
    argument.push(Cost); //Cost

    let TaskQID = jQuery('#selectTaskQID  option:selected').val();
    if (faltyValue(TaskQID))
        TaskQID = '';
    argument.push(TaskQID); //TaskQID
    


    let Reference = jQuery('#inputReference').val();
    argument.push(Reference); //Reference

    let ReferenceDate = jQuery('#inputReferenceDate').val();
    argument.push(ReferenceDate); //ReferenceDate


    let Priority = jQuery('#inputPriority').val();
    argument.push(Priority); //Priority

    let IsRecurring = '';
    if ($("#checkboxIsRecurring").is(':checked'))
        IsRecurring = true;
    else
        IsRecurring = false;
    argument.push(IsRecurring);//IsRecurring


    let SourceEmployeeQID = jQuery('#selectSourceEmployeeQID  option:selected').val();
    if (faltyValue(SourceEmployeeQID))
        SourceEmployeeQID = '';
    argument.push(SourceEmployeeQID); //TypeQID

    let EmployeeQID = jQuery('#selectEmployeeQID  option:selected').val();
    if (faltyValue(EmployeeQID))
        EmployeeQID = '';
    argument.push(EmployeeQID); //TypeQID

    let SourceLocationQID = jQuery('#selectSourceLocationQID  option:selected').val();
    if (faltyValue(SourceLocationQID))
        SourceLocationQID = '';
    argument.push(SourceLocationQID); //TypeQID

    let LocationQID = jQuery('#selectLocationQID  option:selected').val();
    if (faltyValue(LocationQID))
        LocationQID = '';
    argument.push(LocationQID); //TypeQID

    let SourceContactQID = jQuery('#selectSourceContactQID  option:selected').val();
    if (faltyValue(SourceContactQID))
        SourceContactQID = '';
    argument.push(SourceContactQID); //TypeQID

    let ContactQID = jQuery('#selectContactQID  option:selected').val();
    if (faltyValue(ContactQID))
        ContactQID = '';
    argument.push(ContactQID); //TypeQID
    
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Ins";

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
                ShowNewTasks(response.d);
                location.reload();

                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        }
    );
}
// #endregion

// #region View after Insert ShowNewTasks(result) 1 Refrences From Insert
function ShowNewTasks(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTasks", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let TypeQID = row["TypeQID"];
        let TypeQID_Name = row["TypeQID_Name"];
        let Status = row["Status"];
        let CreatedByQID = row["CreatedByQID"];
        let CreatedByQID_Name = row["CreatedByQID_Name"];
        let CreatedByNotes = row["CreatedByNotes"];
        let Description = row["Description"];
        let StartDateTime = row["StartDateTime"];
        let PlannedTime = row["PlannedTime"];
        let DatePart = row["DatePart"];
        let Start = row["Start"];
        let End = row["End"];
        let InChargeQID = row["InChargeQID"];
        let InChargeQID_Name = row["InChargeQID_Name"];
        let InChargeNotes = row["InChargeNotes"];
        let TeamQID = row["TeamQID"];
        let ManagerQID = row["ManagerQID"];
        let ManagerNotes = row["ManagerNotes"];
        let ProjectQID = row["ProjectQID"];
        let StageQID = row["StageQID"];
        let Canceled = row["Canceled"];
        let Finished = row["Finished"];
        let Cost = row["Cost"];
        let TaskQID = row["TaskQID"];

        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + 'StatusField">' + Status + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-CreatedByQID_NameField">' + CreatedByQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-InChargeQID_NameField">' + InChargeQID_Name + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Tasks_View(' + "'ViewCick'" + ', this.name); "  data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Tasks_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }


    $('#tbodyTasks').prepend(newrowdetails);

}
// #endregion

// #region update Tasks_update() 1 Refrences
function Tasks_update() {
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
    argument.push(iUID); //iUID

    let TypeQID = jQuery('#selectTypeQID  option:selected').val();
    if (faltyValue(TypeQID))
        TypeQID = '';
    argument.push(TypeQID); //TypeQID

    let CreatedByQID = jQuery('#inputhiddenCreatedByQID').val();
    argument.push(CreatedByQID); //CreatedByQID

    let CreatedByNotes = jQuery('#inputCreatedByNotes').val();
    argument.push(CreatedByNotes); //CreatedByNotes

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let StartDateTime = jQuery('#inputStartDateTime').val();
    argument.push(StartDateTime); //StartDateTime

    let PlannedTime = jQuery('#inputPlannedTime').val();
    argument.push(PlannedTime); //PlannedTime

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let Start = jQuery('#inputStart').val();
    argument.push(Start); //Start

    let End = jQuery('#inputEnd').val();
    argument.push(End); //End

    let InChargeQID = jQuery('#selectInChargeQID  option:selected').val();
    if (faltyValue(InChargeQID))
        InChargeQID = '';
    argument.push(InChargeQID); //InChargeQID

    let InChargeNotes = jQuery('#inputInChargeNotes').val();
    argument.push(InChargeNotes); //InChargeNotes

    let TeamQID = jQuery('#selectTeamQID  option:selected').val();
    if (faltyValue(TeamQID))
        TeamQID = '';
    argument.push(TeamQID); //TeamQID

    let ManagerQID = jQuery('#selectManagerQID  option:selected').val();
    if (faltyValue(ManagerQID))
        ManagerQID = '';
    argument.push(ManagerQID); //ManagerQID

    let ManagerNotes = jQuery('#inputManagerNotes').val();
    argument.push(ManagerNotes); //ManagerNotes

    let ProjectQID = jQuery('#selectProjectQID  option:selected').val();
    if (faltyValue(ProjectQID))
        ProjectQID = '';
    argument.push(ProjectQID); //ProjectQID

    let StageQID = jQuery('#selectStageQID  option:selected').val();
    if (faltyValue(StageQID))
        StageQID = '';
    argument.push(StageQID); //StageQID

    let Canceled = jQuery('#inputCanceled').val();
    argument.push(Canceled);

    let Finished = jQuery('#inputFinished').val();
    argument.push(Finished);

    let Cost = jQuery('#inputCost').val();
    argument.push(Cost); //Cost

    let TaskQID = jQuery('#selectTaskQID  option:selected').val();
    if (faltyValue(TaskQID))
        TaskQID = '';
    argument.push(TaskQID); //TaskQID



    let Reference = jQuery('#inputReference').val();
    argument.push(Reference); //Reference

    let ReferenceDate = jQuery('#inputReferenceDate').val();
    argument.push(ReferenceDate); //ReferenceDate


    let Priority = jQuery('#inputPriority').val();
    argument.push(Priority); //Priority

    let IsRecurring = '';
    if ($("#checkboxIsRecurring").is(':checked'))
        IsRecurring = true;
    else
        IsRecurring = false;
    argument.push(IsRecurring);//IsRecurring


    let SourceEmployeeQID = jQuery('#selectSourceEmployeeQID  option:selected').val();
    if (faltyValue(SourceEmployeeQID))
        SourceEmployeeQID = '';
    argument.push(SourceEmployeeQID); //TypeQID

    let EmployeeQID = jQuery('#selectEmployeeQID  option:selected').val();
    if (faltyValue(EmployeeQID))
        EmployeeQID = '';
    argument.push(EmployeeQID); //TypeQID

    let SourceLocationQID = jQuery('#selectSourceLocationQID  option:selected').val();
    if (faltyValue(SourceLocationQID))
        SourceLocationQID = '';
    argument.push(SourceLocationQID); //TypeQID

    let LocationQID = jQuery('#selectLocationQID  option:selected').val();
    if (faltyValue(LocationQID))
        LocationQID = '';
    argument.push(LocationQID); //TypeQID

    let SourceContactQID = jQuery('#selectSourceContactQID  option:selected').val();
    if (faltyValue(SourceContactQID))
        SourceContactQID = '';
    argument.push(SourceContactQID); //TypeQID

    let ContactQID = jQuery('#selectContactQID  option:selected').val();
    if (faltyValue(ContactQID))
        ContactQID = '';
    argument.push(ContactQID); //TypeQID



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Upd";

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
                Tasks_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        }
    );

}
// #endregion

// #region Tasks_delete(iQID) 1 References
function Tasks_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
// #endregion

// #region Tasks_Delete_Confirm() 1 Refrences
function Tasks_Delete_Confirm()
{
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = $('#inputhiddeniQID').val();

    var argument = [];

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Del";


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
                Tasks_Qry();
                var message = JSON.parse(response.d);
                alert(message.iMessage, message.iClass, "#divDetailsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divSkills", "before");
            }
        });
}

// #endregion

// #region Clear (inputhiddeniQID) 1 Refrences From NewTasks()
function cleardata() {
    $('#fileUploadContianer').html('');

    $('#inputhiddeniQID').val('');
    //$(".form-control").prop('disabled', false);

    //basictab    
    jQuery('#inputiUID').val('');

    //jQuery('#selectTypeQID').val('');

    jQuery('#optgroupCreatedByQIDoption').val('');

    jQuery('#inputCreatedByNotes').val('');

   jQuery('#inputDescription').val('');

   // jQuery('#inputStartDateTime').val('');

    jQuery('#inputPlannedTime').val(1);

    jQuery('#inputStart').val("");

    jQuery('#inputEnd').val("");


    jQuery('#inputInChargeNotes').val('');

    $('#selectFollowerQID').val($('#selectFollowerQID option:first').val()).trigger('change');


    jQuery('#inputManagerNotes').val('');

    jQuery('#selectProjectQID').val('');
    jQuery('#selectInChargeQID').val('');
    jQuery('#selectManagerQID').val('');

    jQuery('#selectStageQID').val('');

    jQuery('#inputCanceled').val(false);

    jQuery('#inputFinished').val(false);

    jQuery('#inputCost').val('');

    jQuery('#selectTaskQID').val('');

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

    $('#inputiUID').prop('disabled', true);
    $('#inputCreatedByNotes').prop('disabled', false);
    $('#inputDescription').prop('disabled', false);
    $('#inputPlannedTime').prop('disabled', false);
    $('#selectInChargeQID').prop('disabled', false);
    $('#selectTypeQID').prop('disabled', false);
    $('#inputStartDateTime').prop('disabled', true);
    $('#inputStart').prop('disabled', true);
    $('#inputEnd').prop('disabled', true);
    $('#inputCanceled').prop('disabled', true);
    $('#inputFinished').prop('disabled', true);

    $('#selectTeamQID').prop('disabled', false);
    $('#selectTaskQID').prop('disabled', false);
    $('#selectProjectQID').prop('disabled', false);
    $('#inputInChargeNotes').prop('disabled', false);
    $('#selectStageQID').prop('disabled', false);
    $('#inputCost').prop('disabled', true);
    $('#selectManagerQID').prop('disabled', false);
    $('#inputManagerNotes').prop('disabled', false);
    $("#inputDescription").addClass(["is-invalid"]);
    $("#validationLbl").removeClass(["d-none"]);
    //CreatedByCommands();
}
// #endregion

// #region init InitTasks() 1 Reference
// #region selectCreatedByCommands(action) CreatedBy_Sp_Qry 2 Reference
function CreatedByCommands() {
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
    argument.push('');//Top
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//Where


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/GetCreatedBy_Sp_Qry";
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
                initCreatedByCommands(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#inputhiddeniQID", "after");
            }
        });


}
// #endregion

//#region initCreatedByCommands(result)
function initCreatedByCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupCreatedByQIDoption').html('');
    $('#inputCreatedByName').html('');
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCreatedByQID", "after");
        return;
    }

    // #region CreatedByQID
    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
        return;
    }

    if (rows.iData.length === 0) {
        jQuery('#optgroupCreatedByQIDoption').append('<label value="">No Data To Provide</label>');
        jQuery('#optgroupCreatedByQIDoption').append('<label value="load">Reload</label>');
        return;
    }

    let CreatedByQIDoption = '';
    let iQID = rows.iData[0]["iQID"];
    let ContactQID_Name = rows.iData[0]["ContactQID_Name"];
    CreatedByQIDoption += '<label value="' + iQID + '">' + ContactQID_Name + '</label>\n';
    $('#inputhiddenCreatedByQID').val(iQID);
    jQuery('#optgroupCreatedByQIDoption').append(CreatedByQIDoption);
    $('#inputCreatedByName').html(CreatedByQIDoption);
    Tasks_Qry();
    // #endregion

}


// #region NewTasks() Get Contants
function NewTasks() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    initSelectCommands();

    //initSelectCommands();
}
// #endregion

function initSelectCommands() {
    selectProjectCommands();
    selectTeamCommands();
    selectManagerCommands();
    selectInChargeCommands();
    selectProjectStagesCommands();
    selectTaskTypeCommands();
    // CreatedByCommands();
    //selectFollowerCommands();
    selectSourceEmployeeCommands();
    selectEmployeeCommands();
    selectSourceLocationCommands();
    selectLocationCommands();
    selectSourceContactCommands();
    selectContactCommands();
    //function toggleButton() {
    //    if ($("#inputhiddeniQID").val().trim() === "") {
    //        $("#inputStart").prop("disabled", true);
    //    } else {
    //        $("#inputStart").prop("disabled", false);
    //    }
    //}

}


function StartTask() {
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let iQID = jQuery('#inputhiddeniQID').val();

    argument.push(iQID);//iQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Start";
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
                Tasks_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTasks", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


}

function EndTask() {


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let iQID = jQuery('#inputhiddeniQID').val();

    argument.push(iQID);//iQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_End";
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
                Tasks_Qry();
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
    let iQID = jQuery('#inputhiddeniQID').val();

    argument.push(iQID);//iQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Finish";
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
                Tasks_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTasks", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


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
    let iQID = jQuery('#inputhiddeniQID').val();

    argument.push(iQID);//iQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Tasks.asmx/Tasks_Sp_Cancel";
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
                Tasks_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTasks", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


}

function InitTasks() {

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
                CreatedByCommands();
                Tasks_Qry();
                //   initSelectCommands();
                selectFollowerCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
// #endregion

function openNewPage() {
    let TaskQID = jQuery('#inputhiddeniQID').val();
    let url = window.location.origin + "/Prj/Task_Milestones?TaskQID=" + encodeURIComponent(TaskQID);

    window.open(url, "_blank"); // Opens in a new tab
}

function TaskFollowers_update() {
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

    let TaskQID = jQuery('#inputhiddenFTaskQID').val();
    argument.push(TaskQID); //iQID

    let FollowerQID = jQuery('#selectFollowerQID  option:selected').val();
    if (faltyValue(FollowerQID))
        FollowerQID = '';
    argument.push(FollowerQID); //TypeQID


    let FollowerQIDOld = jQuery('#inputhiddenFFollowerQIDOld').val();
    argument.push(FollowerQIDOld); //TypeQID


    let FromDate = jQuery('#inputFFromDate').val();
    argument.push(FromDate); //iUID


    let ToDate = jQuery('#inputFToDate').val();
    argument.push(ToDate); //iUID


    let IsStopped = '';
    if ($("#checkboxFIsStopped").is(':checked'))
        IsStopped = true;
    else
        IsStopped = false;
    argument.push(IsStopped);//IsRecurring


    let Note = jQuery('#inputFNote').val();
    argument.push(Note); //Description


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Followers.asmx/Task_Followers_Sp_Upd";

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
                TaskFollowers_Qry(TaskQID);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        }
    );

}


function ViewTaskFollowers(result) {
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
    let FollowerQID = row["FollowerQID"];
    let FromDate = row["FromDate"];
    let ToDate = row["ToDate"];
    let IsStoped = row["IsStoped"];
    let Note = row["Note"];
    let FollowerQID_Name = row["FollowerQID_Name"];


    jQuery('#inputhiddenFTaskQID').val(TaskQID);
    jQuery('#inputhiddenFTaskQID').val(TaskQID);
    jQuery('#inputFFromDate').val(FromDate);
    jQuery('#inputFToDate').val(ToDate);
    jQuery('#inputFNote').val(Note);

    jQuery('#selectFollowerQID').val(FollowerQID);
    jQuery('#inputhiddenFFollowerQIDOld').val(FollowerQID);
    $("#selectFollowerQID").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    if (IsStoped === true || IsStoped === 'True')
        $("#checkboxFIsStopped").prop("checked", true);
    else
        $("#checkboxFIsStopped").prop("checked", false);







}


function saveTaskFollowers() {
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
    let TaskQID = jQuery('#inputhiddeniQID').val();
    argument.push(TaskQID); //iQID

    let FollowerQID = jQuery('#selectFollowerQID  option:selected').val();
    if (faltyValue(FollowerQID))
        FollowerQID = '';
    argument.push(FollowerQID); //TypeQID

    let FromDate = jQuery('#inputFFromDate').val();
    argument.push(FromDate); //iUID


    let ToDate = jQuery('#inputFToDate').val();
    argument.push(ToDate); //iUID


    let IsStopped = '';
    if ($("#checkboxFIsStopped").is(':checked'))
        IsStopped = true;
    else
        IsStopped = false;
    argument.push(IsStopped);//IsRecurring


    let Note = jQuery('#inputFNote').val();
    argument.push(Note); //Description



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prj/Task_Followers.asmx/Task_Followers_Sp_Ins";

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
                ShowNewTaskFollowers(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        }
    );
}


function saveFOrUpdate() {
    let Note = jQuery('#inputFNote').val();



    if (faltyValue(Note)) {
        saveTaskFollowers();
    }
    else {
        TaskFollowers_update();
    }

}


function ShowNewTaskFollowers(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTasks", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let TaskQID = row["TaskQID"];
        let FollowerQID = row["FollowerQID"];
        let FollowerQID_Name = row["FollowerQID_Name"];
        let FromDate = row["FromDate"];
        let ToDate = row["ToDate"];
        let IsStoped = row["IsStoped"];
        let Note = row["Note"];

        newrowdetails += '<tr class="align-content-center" id="' + TaskQID + ';' + FollowerQID + '/tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id="' + TaskQID + ';' + FollowerQID + '-iUIDField">' + FollowerQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id="' + TaskQID + ';' + FollowerQID + '-iUIDField">' + FromDate + '</td>';
        newrowdetails += '<td class="align-middle" id="' + TaskQID + ';' + FollowerQID + 'StatusField">' + ToDate + '</td>';
        newrowdetails += '<td class="align-middle" id="' + TaskQID + ';' + FollowerQID + '-CreatedByQID_NameField">' + Note + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + TaskQID + ';' + FollowerQID + '" onclick="Task_Followers_View(' + "'ViewCick'" + ', this.name); " data-toggle="modal" ><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" id ="Delete_Button" name="' + TaskQID + ';' + FollowerQID + '" onclick="Task_Followers_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModalFollowers" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //  end table row
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }


    $('#tbodyTaskFollowers').prepend(newrowdetails);

}


function Task_Followers_View(event, arg) {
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
    var FollowerQID = argu[1];


    var argument = [];

    argument.push(TaskQID);//iQID
    argument.push(FollowerQID); //TypeQID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Task_Followers.asmx/Task_Followers_Sp_Qry";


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
                    ViewTaskFollowers(response.d);
                    check();
                }
                if (event === 'DeleteCick') {

                    TaskFollowers_delete(TaskQID, FollowerQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        });


}



function TaskFollowersQry() {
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
    let TaskQID = jQuery('#inputhiddeniQID').val();
    argument.push(TaskQID); //iQID

 
    argument.push(''); //TypeQID

    argument.push(''); //iUID


    argument.push(''); //iUID


  
    argument.push('');//IsRecurring


   // let Note = jQuery('#inputFNote').val();
    argument.push(''); //Description
  //  argument.push(''); //Description



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prj/Task_Followers.asmx/Task_Followers_Sp_Qry";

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
                ShowNewTaskFollowers(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTasks", "before");
            }
        }
    );
}
