jQuery(window).ready(
    function () {
        InitVisits();
    }
);

//QRY
function Visits_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;
    $('#VisitsLoad').removeClass(['d-none']);
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let GetPlan = $('#inputhiddenPlan').val();
    var SelectDate = $('#SelectDate').val();
    var argument = [];
    argument.push(GetPlan);//PlanQID   
    argument.push('');//SID
    argument.push('');//CoordinatorQID
    argument.push('');//CustomerQID
    argument.push('');//ContactQID
    argument.push('');//ObjectiveQID
    argument.push('');//ResultQID
    argument.push('');//Top
    if (SelectDate != '') {
        argument.push('cast(StartTime AS Date) = \'' + SelectDate + '\'');//Where
    }
    else {
        argument.push('');//Where
    }
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

        var data = { Credential: arr, Data: argument };
        var datastr = JSON.stringify(data);
        var srv = "/iServices/Core/Sal/Visits.asmx/Sal_Visits_Qry";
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
                    ShowVisits(response.d);
                    ShowVisitsResult(response.d);
                    $('#VisitsLoad').addClass(['d-none']);
                },
                error: function (response, status, err) {
                    AlertDissmissalText(err, "Danger", "#divSkills", "before");
                }
            });

}
function ShowVisits(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyVisits').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var PlanQID = row["PlanQID"];
        var SID = row["SID"];
        var iUID = row["iUID"]
        var CustomerQID_Name = row["ContactQID_Name"];
        var ObjectiveQID_Name = row["ObjectiveQID_Name"];
        var ResultQID_Name = row["ResultQID_Name"];
        var Reviewed = row["Reviewed"];
        var Accepted = row["Accepted"];
        var hiddenManger = jQuery('#hiddenManger').val();

        rowdetails += '<tr class="align-content-center" id="' + SID + '-Vs">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + SID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + SID + '-CustomerQID_NotesField">' + CustomerQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + SID + '-ObjectiveQID_NameField">' + ObjectiveQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + SID + '-ResultQID_NameField">' + ResultQID_Name + '</td>';

        if (hiddenManger === '1') {
            if (Reviewed === "False" && Accepted === "False") {
               
                rowdetails += '<td class="align-middle" id ="' + SID + '-ReviewedField">' + '<button type="button" name="' + SID + '" onclick="update_Visits_Review(this.name);" class="btn waves-effect waves-light btn-rounded btn-secondary">Reviewed</button>' + '</td>';
                rowdetails += '<td class="align-middle" id ="' + SID + '-AcceptedField"> Pending to Review </td>';
                rowdetails += '<td class="text-center">';
                //table row Controls
                rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + SID + '" onclick="View_Visits(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
                rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + SID + '" onclick="View_Visits(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
                //end table row
                rowdetails += '</td>';
            }
            else if (Reviewed === "True" && Accepted === "False") {
              
                rowdetails += '<td class="align-middle" id ="' + SID + '-ReviewedField">' + Reviewed + '</td>';
                rowdetails += '<td class="align-middle" id ="' + SID + '-AcceptedField">' + '<button type="button" name="' + SID + '" onclick="update_Visits_Accept(this.name);"  class="btn waves-effect waves-light btn-rounded btn-primary">Accept</button>' + '</td>';
                rowdetails += '<td class="text-center">';
                //table row Controls
                rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + SID + '" onclick="View_Visits(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
                //end table row
                rowdetails += '</td>';
            }
            else if (Reviewed === "True" && Accepted === "True") {
               
                rowdetails += '<td class="align-middle" id ="' + SID + '-ReviewedField">' + Reviewed + '</td>';
                rowdetails += '<td class="align-middle" id ="' + SID + '-AcceptedField">' + Accepted + '</td>';
                rowdetails += '<td class="text-center">';
                //table row Controls
                rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + SID + '" onclick="View_Visits(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';

                //end table row
                
            }
        }
        else {
            if (Reviewed === "False" && Accepted === "False") {
             
                rowdetails += '<td class="align-middle" id ="' + SID + '-ReviewedField">pending</td>';
                rowdetails += '<td class="align-middle" id ="' + SID + '-AcceptedField">pending</td>';
                rowdetails += '<td class="text-center">';
                //table row Controls
                rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + SID + '" onclick="View_Visits(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
                rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + SID + '" onclick="View_Visits(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
               
            }
            else if (Reviewed === "True" && Accepted === "False") {
               
                rowdetails += '<td class="align-middle" id ="' + SID + '-ReviewedField">' + Reviewed + '</td>';
                rowdetails += '<td class="align-middle" id ="' + SID + '-AcceptedField">pending</td>';
                rowdetails += '<td class="text-center">';
                //table row Controls
                rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + SID + '" onclick="View_Visits(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
              
            }
            else if (Reviewed === "True" && Accepted === "True") {
                rowdetails += '<td class="align-middle" id ="' + SID + '-ReviewedField">' + Reviewed + '</td>';
                rowdetails += '<td class="align-middle" id ="' + SID + '-AcceptedField">' + Accepted + '</td>';
                rowdetails += '<td class="text-center">';
                //table row Controls
                rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + SID + '" onclick="View_Visits(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';

                //end table row
                
            }
        }

        rowdetails += '</td>';
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyVisits').append(rowdetails);

}
function ShowVisitsResult(result) {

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

//View
function View_Visits(event, SID) {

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

    let PlanQID = jQuery('#inputhiddenPlan').val();
     
    argument.push(PlanQID);//PlanQID   
    argument.push(SID);//SID
    argument.push('');//CoordinatorQID
    argument.push('');//CustomerQID
    argument.push('');//ContactQID
    argument.push('');//ObjectiveQID
    argument.push('');//ResultQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visits.asmx/Sal_Visits_Qry";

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
                    ViewVisits(response.d);
                }
                if (event === 'DeleteCick') {
                    //delete_Visits(iQID);
                    $('#inputhiddenSID').val(SID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divHoliday", "before");
            }
        });


}
function ViewVisits(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divVisits", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var PlanQID = row["PlanQID"]
    var SID = row["SID"];
    var iUID = row["iUID"];
    var CoordinatorQID = row["CoordinatorQID"];
    var CustomerQID = row["CustomerQID"];
    var ContactQID = row["ContactQID"];
    var ObjectiveQID = row["ObjectiveQID"];
    var ObjectiveNotes = row["ObjectiveNotes"];
    var Result = row["Result"];
    var ResultQID = row["ResultQID"];
    var ResultNotes = row["ResultNotes"];
    var DepartmentSID = row["DepartmentSID"];
    var StartTime = row["StartTime"];
    var SplitStartTime = StartTime.split(' ');
    var SDate = SplitStartTime[0]
    var STime = SplitStartTime[1]
    
    var EndTime = row["EndTime"];
    var SplitEndTime = EndTime.split(' ');
    var EDate = SplitEndTime[0]
    var ETime = SplitEndTime[1]

    var TimeVariant = row["TimeVariant"];
    var CheckIn = row["CheckIn"];
    var CheckOut = row["CheckOut"];
    var Notes = row["Notes"];
    var Description = row["Description"];
    var Evaluation = row["Evaluation"];
    var Reviewed = row["Reviewed"];
    var Accepted = row["Accepted"];
    var TerritoryQID = row["TerritoryQID"];
    var iAccountQID = row["iAccountQID"];    
    var CoordinatorQID_ContactQID_Name = row["CoordinatorQID_ContactQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];


    $('#inputhiddenSID').val(SID);
    $('#SelectPlan').val(PlanQID);
    //basictab    
    jQuery('#inputiUID').val(iUID);
    //jQuery('#SelectCoordinator').val(CoordinatorQID).trigger('change');
    $('#inputhiddenCordinator').val(CoordinatorQID);
    $('#labelContactQIDName').text(CoordinatorQID_ContactQID_Name);
   
    jQuery('#SelectCustomer').val(CustomerQID);
    jQuery('#SelectCustomer').trigger('change');
    jQuery('#SelectContact').val(ContactQID).trigger('change');
    jQuery('#SelectObjective').val(ObjectiveQID).trigger('change');
    jQuery('#textResult').val(Result);
  
    jQuery('#SelectResult').val(ResultQID).trigger('change');
    

    //let Resultsoption = '<option id="selectedResultsoption" value="' + ResultQID + '</option>\n';
    //jQuery('#SelectResult').append(Resultsoption);
    //jQuery('#SelectResult').val(ResultQID);
    ////$("#SelectResult").select2().on('select2:select', function (evt) {
    ////    $(this).attr("title", $(this).val());
    ////});


    jQuery('#textResultNotes').val(ResultNotes);

    jQuery('#SelectTerritory').val(TerritoryQID).trigger('change');
   
    jQuery('#StartTime').val(STime);
    jQuery('#StartDate').val(SDate);
      
    jQuery('#EndTime').val(ETime);
    jQuery('#EndDate').val(EDate);
    jQuery('#inputTimeVariant').val(TimeVariant);
    jQuery('#CheckIn').val(CheckIn);
    jQuery('#CheckOut').val(CheckOut);
    jQuery('#textareaNotes').val(Notes);
    jQuery('#textareaDescription').val(Description);
    jQuery('#textObjectiveNotes').val(ObjectiveNotes);

    jQuery('#inputhiddenRate').val(Evaluation);

    if (Evaluation == 20) {
        $("#First").addClass(['text-warning']);
        $("#Second").removeClass(['text-warning']);
        $("#Third").removeClass(['text-warning']);
        $("#Fourth").removeClass(['text-warning']);
        $("#Fifth").removeClass(['text-warning']);
    }
    else if (Evaluation == 40) {
        $("#First").addClass(['text-warning']);
        $("#Second").addClass(['text-warning']);
        $("#Third").removeClass(['text-warning']);
        $("#Fourth").removeClass(['text-warning']);
        $("#Fifth").removeClass(['text-warning']);
    }
    else if (Evaluation == 60) {
        $("#First").addClass(['text-warning']);
        $("#Second").addClass(['text-warning']);
        $("#Third").addClass(['text-warning']);
        $("#Fourth").removeClass(['text-warning']);
        $("#Fifth").removeClass(['text-warning']);
    }
    else if (Evaluation == 80) {
        $("#First").addClass(['text-warning']);
        $("#Second").addClass(['text-warning']);
        $("#Third").addClass(['text-warning']);
        $("#Fourth").addClass(['text-warning']);
        $("#Fifth").removeClass(['text-warning']);
    }
    else if (Evaluation == 100) {
        $("#First").addClass(['text-warning']);
        $("#Second").addClass(['text-warning']);
        $("#Third").addClass(['text-warning']);
        $("#Fourth").addClass(['text-warning']);
        $("#Fifth").addClass(['text-warning']);
    }
    else {
        $("#inputhiddenRate").val(0);
    }

    //jQuery('#SelectDepartment').select2().val(DepartmentSID).trigger("change");
    jQuery('#SelectDepartment').val(DepartmentSID).trigger('change');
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

//insert or update
function saveOrUpdate() {
    if (jQuery('#inputhiddenSID').val() == null || jQuery('#inputhiddenSID').val() == '') {
        Insert_Visits();
    }
    else {
        update_Visits();
    }
}

//insert
function Insert_Visits() {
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

    let PlanQID = jQuery('#inputhiddenPlan').val();
    argument.push(PlanQID);//PlanQID 0

    argument.push('');//SID 1

    argument.push('');//iUID 2

    //let CoordinatorQID = jQuery('#SelectCoordinator').val();
    //argument.push(CoordinatorQID);//CoordinatorQID 3
    let CoordinatorQID = $('#inputhiddenCordinator').val();
    argument.push(CoordinatorQID);//CoordinatorQID 3

    let CustomerQID = jQuery('#SelectCustomer').val();
    argument.push(CustomerQID);//Customer 4

    let Department = jQuery('#SelectDepartment').val();
    argument.push(Department);//DepartmentSID 5

    let TerritoryQID = jQuery('#SelectTerritory').val();
    argument.push(TerritoryQID);//TerritoryQID 6

    let ContactQID = jQuery('#SelectContact').val();
    argument.push(ContactQID);//ContactQID 7

    let ObjectiveQID = jQuery('#SelectObjective').val();
    argument.push(ObjectiveQID);//ObjectiveQID 8

    let textObjectiveQID = jQuery('#textObjectiveNotes').val();
    argument.push(textObjectiveQID);//Objective 9

    let ResultQID = jQuery('#SelectResult').val();
    argument.push(ResultQID);//ResultQID 10

    let ResultNotes = jQuery('#textResultNotes').val();
    argument.push(ResultNotes);//ResultNotes 11

    let StartDate = jQuery('#StartDate').val();
    let StartTime = jQuery('#StartTime').val();
    let starDateTime = StartDate + ' ' + StartTime;
    argument.push(starDateTime);//StartTime  12

    let EndDate = jQuery('#EndDate').val();
    let EndTime = jQuery('#EndTime').val();
    let EndDateTime = EndDate + ' ' + EndTime;
    argument.push(EndDateTime);//EndTime 13

    let TimeVariant = jQuery('#inputTimeVariant').val();
    argument.push(TimeVariant);//TimeVariant 14


    argument.push('');//CheckIn 15
    argument.push('');//CheckOut 16
    argument.push('');//Notes 17

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description);//Description 18


    let Evaluation = jQuery('#inputhiddenRate').val();
    if (Evaluation === null || Evaluation ==='') {
        argument.push(0);//Evaluation 19
    }
    else {
        argument.push(Evaluation);//Evaluation 19
    }

    argument.push(false);//Reviewed 20
    argument.push(false);//Accepted 21

    let ExceptionQID = jQuery('#SelectException').val();
    argument.push(ExceptionQID);//ExceptionQID 22

    let ExceptionNotes = jQuery('#ExceptionNotes').val();
    argument.push(ExceptionNotes);//ExceptionNotes 23

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visits.asmx/Sal_Visits_Ins";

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
                Show_New_Visits(response.d);
                AlertDissmissalText('Visit Saved Successfully!', "Success", "#divVisits", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divVisits", "before");
            }
        }
    );

}
function Show_New_Visits(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divVisits", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var PlanQID = row["PlanQID"];
        var iUID = row["iUID"];
        var SID = row["SID"];
        var CustomerQID_Name = row["ContactQID_Name"];
        var ObjectiveQID_Name = row["ObjectiveQID_Name"];
        var Result = row["Result"];
        var Reviewed = row["Reviewed"];
        var Accepted = row["Accepted"];

        newrowdetails += '<tr class="align-content-center bg-info text-white" id="' + SID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + SID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + SID + '-CustomerQID_NotesField">' + CustomerQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + SID + '-ObjectiveQID_NameField">' + ObjectiveQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + SID + '-ResultField">' + Result + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + SID + '-ReviewedField">' + Reviewed + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + SID + '-AcceptedField">' + Accepted + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + SID + '" onclick="View_Visits(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + SID + '" onclick="View_Visits(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        newrowdetails += '</td>';

        rownumber++;
        newrowdetails += '</tr>';
    }

    $('#tbodyVisits').prepend(newrowdetails);

}
//update
function update_Visits() {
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
    let PlanQID = jQuery('#inputhiddenPlan').val();
    argument.push(PlanQID);//PlanQID 0
    argument.push(PlanQID);//PlanQIDOld 1

    let inputhiddenSID = jQuery('#inputhiddenSID').val();
    argument.push(inputhiddenSID);//SID 2
    argument.push(inputhiddenSID);//SIDold  3

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID 4

    //let CoordinatorQID = jQuery('#SelectCoordinator').val();
    //argument.push(CoordinatorQID);//CoordinatorQID 5
    let CoordinatorQID = $('#inputhiddenCordinator').val();
    argument.push(CoordinatorQID);//CoordinatorQID 5

    let CustomerQID = jQuery('#SelectCustomer').val();
    argument.push(CustomerQID);//Customer 6

    let Department = jQuery('#SelectDepartment').val();
    argument.push(Department);//DepartmentSID 7

    let TerritoryQID = jQuery('#SelectTerritory').val();
    argument.push(TerritoryQID);//TerritoryQID 8

    let ContactQID = jQuery('#SelectContact').val();
    argument.push(ContactQID);//ContactQID 9

    let ObjectiveQID = jQuery('#SelectObjective').val();
    argument.push(ObjectiveQID);//ObjectiveQID 10

    let textObjectiveQID = jQuery('#textObjectiveNotes').val();
    argument.push(textObjectiveQID);//Objective 11

    let ResultQID = jQuery('#SelectResult').val();
    argument.push(ResultQID);//ResultQID 12

    let ResultNotes = jQuery('#textResultNotes').val();
    argument.push(ResultNotes);//ResultNotes 13

    let StartDate = jQuery('#StartDate').val();
    let StartTime = jQuery('#StartTime').val();
    let starDateTime = StartDate + ' ' + StartTime;
    argument.push(starDateTime);//StartTime  14

    let EndDate = jQuery('#EndDate').val();
    let EndTime = jQuery('#EndTime').val();
    let EndDateTime = EndDate + ' ' + EndTime;
    argument.push(EndDateTime);//EndTime 15

    let TimeVariant = jQuery('#inputTimeVariant').val();
    argument.push(TimeVariant);//TimeVariant 16


    argument.push('');//CheckIn 17
    argument.push('');//CheckOut 18
    argument.push('');//Notes 19

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description);//Description 20


    let Evaluation = jQuery('#inputhiddenRate').val();
    if (Evaluation === null || Evaluation === '') {
        argument.push(0);//Evaluation 21
    }
    else {
        argument.push(Evaluation);//Evaluation 22
    }

    argument.push(false);//Reviewed 23
    argument.push(false);//Accepted 24

    let ExceptionQID = jQuery('#SelectException').val();
    argument.push(ExceptionQID);//ExceptionQID 25

    let ExceptionNotes = jQuery('#ExceptionNotes').val();
    argument.push(ExceptionNotes);//ExceptionNotes 26

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visits.asmx/Sal_Visits_upd";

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
                AlertDissmissalText('Visit Updated Successfully!', "Success", "#divVisits", "before");
                UpdateVisitRow(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divVisits", "before");
            }
        }
    );

}
function update_Visits_Review(SID) {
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
    let PlanQID = jQuery('#inputhiddenPlan').val();
    argument.push(PlanQID);//PlanQID 

    let inputhiddenSID = SID;
    argument.push(inputhiddenSID);//SID 

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visits.asmx/Sal_Visits_Reviwed";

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
                UpdateVisitRow(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        }
    );

}
function update_Visits_Accept(SID) {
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
    let PlanQID = jQuery('#inputhiddenPlan').val();
    argument.push(PlanQID);//PlanQID 0

    let inputhiddenSID = SID;
    argument.push(inputhiddenSID);//SID 2

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visits.asmx/Sal_Visits_Accepted";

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
                UpdateVisitRow(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        }
    );

}


function UpdateVisitRow(result) {
    let rows = JSON.parse(result);

    let iData = rows.iData;
    let row = iData[0];
    let SIDs = row.SID;

    let Plan = $('#inputhiddenPlan').val();
   

    var UpdRow = jQuery('#' + SIDs + '-Vs');

    let iUID = row.iUID;
    let CustomerQID = row.ContactQID_Name;
    let ObjectiveQID = row.ObjectiveQID_Name;
    let ResultQID_Name = row.ResultQID_Name;
    let Reviewed = row.Reviewed;
    let Accepted = row.Accepted;
    

    //jQuery('#' + SIDs + '-Vs').html("");

    UpdRow.find('#' + SIDs + '-iUIDField').text(iUID);
    UpdRow.find('#' + SIDs + '-CustomerQID_NotesField').text(CustomerQID);
    UpdRow.find('#' + SIDs + '-ObjectiveQID_NameField').text(ObjectiveQID);
    UpdRow.find('#' + SIDs + '-ResultQID_NameField').text(ResultQID_Name);
    
    if ((Reviewed === true || Reviewed === 'True') && (Accepted === false || Accepted === 'False')) {
        UpdRow.find('#' + SIDs + '-ReviewedField').text('Reviewed');
        UpdRow.find('#' + SIDs + '-AcceptedField').html('<button type="button" name="' + SIDs + '" onclick="update_Visits_Accept(this.name);"  class="btn waves-effect waves-light btn-rounded btn-primary">Accept</button>');
    }
    else if ((Accepted === true || Accepted === 'True') && (Reviewed === true || Reviewed === 'True')) {
        UpdRow.find('#' + SIDs + '-ReviewedField').text('Reviewed');
        UpdRow.find('#' + SIDs + '-AcceptedField').text('Accepted');
    }
}

//delete
function delete_Visits() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let SID = $('#inputhiddenSID').val();
    var argument = [];

    let GetPlan = $('#inputhiddenPlan').val();
    argument.push(GetPlan);//PlanQID

    argument.push(SID);//SID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sal/Visits.asmx/Sal_Visits_del";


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
                Visits_Qry();
                $('#inputhiddenSID').val('');

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}


//init
function InitVisits() {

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
                $('#inputhiddenCredential').val(response.d);
                Zones_Qry();
                coordintors();
                VisitPlan_Qry();
                selectCoordinatorsCommands();
                selectObjectivesCommands();
                selectCustomerCommands();
                selectContactsCommands();
                SelectResultCommands();
                Exceptions();
                
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
