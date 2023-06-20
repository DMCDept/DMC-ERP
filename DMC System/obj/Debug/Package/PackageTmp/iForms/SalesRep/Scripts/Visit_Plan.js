jQuery(window).ready(
    function () {
        InitVisitPlan();
    }
);      

//QRY
function VisitPlan_Qry() {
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
    argument.push('');//CoordinatorQID
    argument.push('');//MangerQID
    argument.push('');//SectorQID
    argument.push('');//TerritoryQID
    argument.push('');//ObjectiveQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visit_Plan.asmx/Sal_CurrentVisitPlan_Qry";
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
                ShowVisitPlan(response.d);
                ShowActiVisitPlan(response.d);
              
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSalesRep_Grid", "before");
            }
        });

}
function ShowVisitPlan(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodySalesRep').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSalesRep_Grid", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var StartDate = row["StartDate"];
        var EndDate = row["EndDate"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-StartDateField">' + StartDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-EndDateField">' + EndDate + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="View_Visit_Plan(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="View_Visit_Plan(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodySalesRep').append(rowdetails);

}
function ShowActiVisitPlan(result) {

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
        AlertDissmissalText(msg, cls, "#divSalesRep_Grid", "before");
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
function View_Visit_Plan(event, iQID) {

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
    argument.push('');//CoordinatorQID
    argument.push('');//MangerQID
    argument.push('');//SectorQID
    argument.push('');//TerritoryQID
    argument.push('');//ObjectiveQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visit_Plan.asmx/Sal_Visit_Plan_Qry";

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
                    ViewVisitPlan(response.d);
                }
                if (event === 'DeleteCick') {
                    //delete_Visit_Plan(iQID);
                    $('#inputhiddeniQID').val(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divHoliday", "before");
            }
        });


}
function ViewVisitPlan(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSalesRep_Grid", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var Name = row["Name"];
    var StartDate = row["StartDate"];
    var EndDate = row["EndDate"];
    var Description = row["Description"];
    var Notes = row["Notes"];
    var CoordinatorQID = row["CoordinatorQID"];
    var MangerQID = row["MangerQID"];
    var TerritoryQID = row["TerritoryQID"];
    
    var iAccountQID = row["iAccountQID"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddeniQID').val(iQID);

    //basictab    
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#textareaNotes').val(Notes);
    jQuery('#textareaDescription').val(Description);
    jQuery('#StartDate').val(StartDate);
    jQuery('#EndDate').val(EndDate);
 
    jQuery('#SelectTerritory').val(TerritoryQID).trigger('change');

    //trackingtab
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

//insert or update
function saveOrUpdate() {
    let StartDate = new Date(jQuery('#StartDate').val());
    let EndDate = new Date(jQuery('#EndDate').val());
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        if (EndDate <= StartDate) {
            AlertDissmissalText("Check your end Date!!", "Warning", "#divSalesRep_Grid", "before");

            return;
        }
        else {
            Insert_Visit_Plan();
        }
        
    }
    else {
        update_Visit_Plan();
    }
}

//insert
function Insert_Visit_Plan(){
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

    argument.push('');//iQID 0 

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID 1

    let Name = jQuery('#inputName').val();
    argument.push(Name);//Name 2

    let StartDate = jQuery('#StartDate').val();
    argument.push(StartDate);//StartDate  3
    if (StartDate == null || StartDate == '') {
        AlertDissmissalText("Required!", "Warning", "#StartDate", "before");
        return;
    }
    let EndDate = jQuery('#EndDate').val();
    argument.push(EndDate);//EndDate 4
    if (EndDate == null || EndDate == '') {
        AlertDissmissalText("Required!", "Warning", "#EndDate", "before");
        return;
    }
    let CoordinatorQID = jQuery('#inputhiddenCordinator').val();
    argument.push(CoordinatorQID);//CoordinatorQID 5
   
    let MangerQID = jQuery('#inputhiddenSupervisorQID').val();
    argument.push(MangerQID);//MangerQID 6

    let SectorQID = jQuery('#inputhiddenSector').val();
    argument.push(SectorQID);//SectorQID 7

    let TerritoryQID = jQuery('#SelectTerritory').val();
    argument.push(TerritoryQID);//TerritoryQID 8 
    if (TerritoryQID == null || TerritoryQID == '') {
        AlertDissmissalText("Required!", "Warning", "#SelectTerritory", "before");
        return;
    }
    argument.push(''); //ObjectiveQID 9
    argument.push(''); //ObjectiveNotes 10

    let Notes = jQuery('#textareaNotes').val();
    argument.push(Notes);//Notes 11

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description);//Description 12

    argument.push(false);//Closed 13

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visit_Plan.asmx/Sal_Visit_Plan_Ins";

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
                Show_New_Visit_Plan(response.d);
                AlertDissmissalText('Plan Saved Successfully!', "Success", "#divSalesRep_Grid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSalesRep_Grid", "before");
            }
        }
    );

}
function Show_New_Visit_Plan(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divVisit_Plans", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var StartDate = row["StartDate"];
        var EndDate = row["EndDate"];

        newrowdetails += '<tr class="align-content-center bg-info text-white" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + StartDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + EndDate + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="View_Visit_Plan(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="View_Visit_Plan(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';

        rownumber++;
        newrowdetails += '</tr>';
        }

    $('#tbodySalesRep').prepend(newrowdetails);

}

//update
function update_Visit_Plan() {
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
    var iQID = jQuery('#inputhiddeniQID').val()
    argument.push(iQID);//iQID
    argument.push(iQID);//iQIDOld

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name);//Name 2

    let StartDate = jQuery('#StartDate').val();
    argument.push(StartDate);//StartDate  3

    let EndDate = jQuery('#EndDate').val();
    argument.push(EndDate);//EndDate 4

    let CoordinatorQID = jQuery('#inputhiddenCordinator').val();
    argument.push(CoordinatorQID);//CoordinatorQID 5

    let MangerQID = jQuery('#inputhiddenSupervisorQID').val();
    argument.push(MangerQID);//MangerQID 6

    let SectorQID = jQuery('#inputhiddenSector').val();
    argument.push(SectorQID);//SectorQID 7

    let TerritoryQID = jQuery('#SelectTerritory').val();
    argument.push(TerritoryQID);//TerritoryQID 8 

    argument.push(''); //ObjectiveQID 9
    argument.push(''); //ObjectiveNotes 10

    let Notes = jQuery('#textareaNotes').val();
    argument.push(Notes);//Notes 11

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description);//Description 12

    argument.push(false);//Closed 13
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Visit_Plan.asmx/Sal_Visit_Plan_upd";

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
                UpdateVisiit_PlanRow(argument);
                AlertDissmissalText("Updated Successfully!", "Success", "#divSalesRep_Grid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSalesRep_Grid", "before");
            }
        }
    );

}
function UpdateVisiit_PlanRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddeniQID').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var iUID = row["iUID"];
    var Name = row["Name"];
    var StartDate = row["StartDate"];
    var EndDate = row["EndDate"];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID +  '-NameField').text(Name);
    UpdRow.find('#' + iQID +  '-StartDateField').text(StartDate);
    UpdRow.find('#' + iQID +  '-EndDateField').text(EndDate);

}

//delete
function delete_Visit_Plan() {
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

    var srv = "/iServices/Core/Sal/Visit_Plan.asmx/Sal_Visit_Plan_del";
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

                
                //AlertDissmissalText("Deleted Successfully!", "Warning", "#divSalesRep", "before");
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) {
                    AlertDissmissalText("Sorry You Cant Delete This Plan, it is Already Used!!", "Danger", "#divSalesRep_Grid", "before");
                    $('#inputhiddeniQID').val('');
                }

                else {
                    VisitPlan_Qry();
                    AlertDissmissalText("Deleted Successfully!", "Warning", "#divSalesRep_Grid", "before");
                    $('#inputhiddeniQID').val('');
                }

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSalesRep_Grid", "before");
            }
        });

}

//clear
function cleardata() {

    jQuery('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#textareaNotes').val('');
    jQuery('#textareaDescription').val('');
    jQuery('#StartDate').val('');
    jQuery('#EndDate').val('');

    jQuery('#SelectTerritory').val('').trigger('change');

    //trackingtab
    jQuery('#labeliQID').text("----");
    jQuery('#labeliAccountQID').text("----");
    jQuery('#labeliEntry').text("----");
    jQuery('#labeliEntryTime').text("----");
    jQuery('#labeliEntrySystem').text("----");
    jQuery('#labeliEntryDevice').text("----");
    jQuery('#labeliModify').text("----");
    jQuery('#labeliModifyTime').text("----");
    jQuery('#labeliModifySystem').text("----");
    jQuery('#labeliModifyDevice').text("----");

}

//init
function InitVisitPlan() {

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
                coordintors();
                VisitPlan_Qry();
                Zones_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}