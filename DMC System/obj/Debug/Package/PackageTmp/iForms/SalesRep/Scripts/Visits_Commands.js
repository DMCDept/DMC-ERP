
//Zones
function Zones_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadTerritory").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID 
    argument.push('');//CountryQID 
    argument.push('');//ZoneQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Qry";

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
                ShowZone(response.d);
                $("#loadTerritory").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divZones", "before");
            }
        });


}
function ShowZone(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectZone", "after");
        return;
    }

    let Zoneoption = '<optgroup id="optgroupZoneoptions" label="Zone List">\n';

    if (rows.iData.length === 0) {
        Zoneoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        Zoneoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Zoneoption += '</optgroup>';
    jQuery('#SelectTerritory').append(Zoneoption);
}

//QRY plans
function VisitPlan_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;
    jQuery('#loadPlan').removeClass(['d-none']);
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
    argument.push('');//Keyword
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
                jQuery('#loadPlan').addClass(['d-none']);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectPlan", "before");
            }
        });

}
function ShowVisitPlan(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectPlan", "after");
        return;
    }

    let Planoption = '<optgroup id="optgroupPlanoptions" label="Plan List">\n';

    if (rows.iData.length === 0) {
        Planoption += '<option disabled value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CoordinatorQID = row["CoordinatorQID"];
        let MangerQID = row["MangerQID"];
        let PlanName = row["Name"];
        let startDate = row["StartDate"];
        let EndDate = row["EndDate"];
        Planoption += '<option value="' + iQID + ',' + MangerQID + ',' + CoordinatorQID + ',' + startDate + ',' + EndDate +'">' + PlanName + '</option>\n';
    }
    Planoption += '</optgroup>';
    jQuery('#SelectPlan').append(Planoption);
   
}

function splitPlan() {
    let plan = jQuery('#SelectPlan').val().split(',');
    let planQID = plan[0];
    let MangerQID = plan[1];
    let CoordinatorQID = plan[2];
    let startDate = plan[3];
    let endDate = plan[4];

    $('#inputhiddenPlan').val(planQID);
    let hiddenCordinator = $('#inputhiddenCordinator').val();

    if (MangerQID === hiddenCordinator) {
        jQuery('#htimevariant').removeClass(["d-none"]);
        jQuery('#inputTimeVariant').removeClass(["d-none"]);
        //jQuery('#rateing').removeClass(['d-none']);
        
        jQuery('#textareaNotes').prop("disabled", false);
        jQuery('#hiddenManger').val(1);
        
    }
    else if (CoordinatorQID === hiddenCordinator) {
        jQuery('#htimevariant').addClass(["d-none"]);
        jQuery('#inputTimeVariant').addClass(["d-none"]);
        //jQuery('#rateing').addClass(["d-none"]);
        jQuery('#rateing').prop("disabled", true);
        jQuery('#textareaNotes').prop("disabled", true);
        //jQuery('#SelectCoordinator').val(CoordinatorQID).trigger('change');
        jQuery('#hiddenManger').val('0');
        
    }

    getDays(startDate, endDate);
    Visits_Qry();
}
function cleardata() {

    

    if ($('#hiddenManger').val() == '1') {
        ClearAsManger();
    }
    else if ($('#hiddenManger').val() == '0') {
        ClearAsCoordinator();
    }
    
}
function ClearAsManger() {
    $('#inputhiddenSID').val('');
    //basictab    
    jQuery('#inputiUID').val('');
  
    jQuery('#SelectCustomer').val('').trigger('change');
    jQuery('#SelectTerritory').val('').trigger('change');
    jQuery('#SelectContact').val('').trigger('change');
    jQuery('#SelectObjective').val('').trigger('change');
    jQuery('#textObjectiveNotes').val('');

   /* jQuery('#SelectResult').val('').trigger('change');*/
    jQuery('#SelectResult').val($("#SelectResult option:first").val());
    $("#SelectResult").trigger('change');
    //jQuery('#selectedResultsoption').remove();

    jQuery('#textResultNotes').val('');
    if ($('#SelectDate').val() != '') {
        $('#StartDate').val($('#SelectDate').val());
        $('#EndDate').val($('#SelectDate').val());
    }

    else {
        jQuery('#StartDate').val('');
        jQuery('#EndDate').val('');
    }
    
    jQuery('#inputTimeVariant').val(0);
    jQuery('#CheckIn').val('');
    jQuery('#CheckOut').val('');
    jQuery('#textareaNotes').val('');
    jQuery('#textareaDescription').val('');
    jQuery('#StartTime').val('');
    jQuery('#EndTime').val('');

    jQuery('#inputhiddenRate').val('');

    $("#First").removeClass(['text-warning']);
    $("#Second").removeClass(['text-warning']);
    $("#Third").removeClass(['text-warning']);
    $("#Fourth").removeClass(['text-warning']);
    $("#Fifth").removeClass(['text-warning']);


    $("#checkboxReviewed").prop("checked", false);

    $("#checkboxAccepted").prop("checked", false);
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

    //$('#inputhiddenCordinator').val('');
}
function ClearAsCoordinator() {
    $('#inputhiddenSID').val('');
    //basictab    
    jQuery('#inputiUID').val('');

    jQuery('#SelectCustomer').val('').trigger('change');
    jQuery('#SelectContact').val('').trigger('change');
    jQuery('#SelectTerritory').val('').trigger('change');
    jQuery('#SelectObjective').val('').trigger('change');
    jQuery('#textObjectiveNotes').val('');

    //jQuery('#SelectResult').val('').trigger('change');

    jQuery('#SelectResult').val($("#SelectResult option:first").val());
    $("#SelectResult").trigger('change');
    //jQuery('#selectedResultsoption').remove();

    jQuery('#textResultNotes').val('');

    if ($('#SelectDate').val() != '') {
        $('#StartDate').val($('#SelectDate').val());
        $('#EndDate').val($('#SelectDate').val());
    }
    else {
        jQuery('#StartDate').val('');
        jQuery('#EndDate').val('');
    }
    jQuery('#inputTimeVariant').val(0);
    jQuery('#CheckIn').val('');
    jQuery('#CheckOut').val('');
    jQuery('#textareaNotes').val('');
    jQuery('#textareaDescription').val('');
    jQuery('#StartTime').val('');
    jQuery('#EndTime').val('');

    jQuery('#inputhiddenRate').val('');

    $("#First").removeClass(['text-warning']);
    $("#Second").removeClass(['text-warning']);
    $("#Third").removeClass(['text-warning']);
    $("#Fourth").removeClass(['text-warning']);
    $("#Fifth").removeClass(['text-warning']);


    $("#checkboxReviewed").prop("checked", false);

    $("#checkboxAccepted").prop("checked", false);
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

    //$('#inputhiddenCordinator').val('');
}

//QRY coordinator
function selectCoordinatorsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCoordinator").removeClass(["d-none"]);
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//SectorQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Coordinators.asmx/Sal_Coordinator_Qry";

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
                initCoordinatorsCommands(response.d);
                $("#loadCoordinator").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCoordinators", "after");
            }
        });


}
function initCoordinatorsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCoordinators", "after");
        return;
    }

    let Coordinatorsoption = '<optgroup id="optgroupCoordinatorsoptions" label="Coordinators List">\n';

    if (rows.iData.length === 0) {
        Coordinatorsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CoordinatorsName = row["ContactQID_Name"];
        Coordinatorsoption += '<option value="' + iQID + '">' + CoordinatorsName + '</option>\n';
    }
    Coordinatorsoption += '</optgroup>';
    jQuery('#SelectCoordinator').append(Coordinatorsoption);
}

//QRY Objectives
function selectObjectivesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Objectives = jQuery('#SelectObjective').val();


    $("#loadObjective").removeClass(["d-none"]);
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
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Objectives.asmx/Sal_Objectives_Qry";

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
                initObjectivesCommands(response.d);
                $("#loadObjective").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectObjectives", "after");
            }
        });


}
function initObjectivesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectObjectives", "after");
        return;
    }

    let Objectivesoption = '<optgroup id="optgroupObjectivesoptions" label="Objectives List">\n';

    if (rows.iData.length === 0) {
        Objectivesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ObjectivesName = row["Name"];
        Objectivesoption += '<option value="' + iQID + '">' + ObjectivesName + '</option>\n';
    }
    Objectivesoption += '</optgroup>';
    jQuery('#SelectObjective').append(Objectivesoption);
}

//QRY Customer
function selectCustomerCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Customer = jQuery('#SelectCustomer').val();

    $("#loadCustomer").removeClass(["d-none"]);
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Customers.asmx/Sal_Customer_Qry";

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
                initCustomerCommands(response.d);
                $("#loadCustomer").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCustomer", "after");
            }
        });


}
function initCustomerCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCustomer", "after");
        return;
    }

    let Customeroption = '<optgroup id="optgroupCustomeroptions" label="Customer List">\n';

    if (rows.iData.length === 0) {
        Customeroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CustomerName = row["ContactQID_Name"];
        Customeroption += '<option value="' + iQID + '">' + CustomerName + '</option>\n';
    }
    Customeroption += '</optgroup>';
    jQuery('#SelectCustomer').append(Customeroption);
}

//QRY Contacts
function selectContactsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Contacts = jQuery('#SelectContact').val();

    $("#loadContact").removeClass(["d-none"]);
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//BirthZoneQID,
    argument.push('');//MaritalQID,
    argument.push('');//ReligionQID,
    argument.push('');//NationalityQID,
    argument.push('');//MilitaryQID,
    argument.push('');//BusinessQID,
    argument.push('');//BloodGroupQID,
    argument.push('');//JobQID,
    argument.push('');//SecondNationalityQID,
    argument.push('');//ZoneQID,
    argument.push('');//ClassQID,
    argument.push('');//CategoryQID,
    argument.push('');//DivisionQID,
    argument.push('');//SectorQID,
    argument.push('');//SectionQID,
    argument.push('');//GroupQID,
    argument.push('');//TemplateQID,
    argument.push('');//RepQID,
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry";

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
                initContactsCommands(response.d);
                $("#loadContact").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContacts", "after");
            }
        });


}
function initContactsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContacts", "after");
        return;
    }

    let Contactsoption = '<optgroup id="optgroupContactsoptions" label="Contacts List">\n';

    if (rows.iData.length === 0) {
        Contactsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        Contactsoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Contactsoption += '</optgroup>';
    jQuery('#SelectContact').append(Contactsoption);
}

//QRY Results
function SelectResultCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadResult").removeClass(["d-none"]);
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
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Results.asmx/Sal_Results_Qry";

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
                initResultsCommands(response.d);
                $("#loadResult").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectResult", "after");
            }
        });


}
function initResultsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectResult", "after");
        return;
    }
    $('#optgroupResultsoptions').remove();
    let Resultsoption = '<optgroup id="optgroupResultsoptions" label="Results List">\n';

    if (rows.iData.length === 0) {
        Resultsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        Resultsoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Resultsoption += '</optgroup>';
    jQuery('#SelectResult').append(Resultsoption);
}

//Date
function StartDateEnd() {
   
    $('#EndDate').val($('#StartDate').val());
    $('#EndTime').val($('#StartTime').val());
}
function SelectStartDateEnd() {

    $('#StartDate').val($('#SelectDate').val());
    $('#EndDate').val($('#SelectDate').val());

}

//Get Days
function getDays(startDate, endDate) {
    var lastDay = new Date(endDate);

    var dateArray = new Array();
    var currentDate = new Date(startDate);
    var Dates = new Date();
    while (currentDate <= lastDay) {

        let formatted_date = currentDate.getFullYear() + "-" + (currentDate.getMonth() + 1) + "-" + currentDate.getDate();
       
        dateArray.push(formatted_date);
        currentDate.setDate(currentDate.getDate() + 1);
        
    }
    ShowDates(dateArray);
}
function ShowDates(result) {

   
    let Dateoption = '<optgroup id="optgroupdatesoptions" label="Plan List">\n';

    if (result.length === 0) {
        Dateoption += '<option disabled value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < result.length; ++z) {
        let row = result[z];
        
        Dateoption += '<option value="' + row + '">' + row + '</option>\n';
    }
    Dateoption += '</optgroup>';
    jQuery('#SelectDate').append(Dateoption);
}

//accepted or Reviewed
function Review() {
    jQuery('#inputName').prop("disabled", true);
    jQuery('#StartDate').prop("disabled", true);
    jQuery('#StartTime').prop("disabled", true);
    jQuery('#EndDate').prop("disabled", true);
    jQuery('#EndTime').prop("disabled", true);
    jQuery('#SelectCoordinator').prop("disabled", true);
    jQuery('#SelectCustomer').prop("disabled", true);
    jQuery('#SelectContact').prop("disabled", true);
    jQuery('#SelectObjective').prop("disabled", true);
    jQuery('#textObjectiveNotes').prop("disabled", true);
    jQuery('#SelectResult').prop("disabled", false);
    jQuery('#textResultNotes').prop("disabled", false);
    jQuery('#textareaNotes').prop("disabled", true);
    jQuery('#textareaDescription').prop("disabled", true);
    $("#checkboxReviewed").prop("disabled", true);
    $("#checkboxAccepted").prop("disabled", false);
}  
function Accept() {
    jQuery('#inputName').prop("disabled", true);
    jQuery('#StartDate').prop("disabled", true);
    jQuery('#StartTime').prop("disabled", true);
    jQuery('#EndDate').prop("disabled", true);
    jQuery('#EndTime').prop("disabled", true);
    jQuery('#SelectCoordinator').prop("disabled", true);
    jQuery('#SelectCustomer').prop("disabled", true);
    jQuery('#SelectContact').prop("disabled", true);
    jQuery('#SelectObjective').prop("disabled", true);
    jQuery('#textObjectiveNotes').prop("disabled", true);
    jQuery('#SelectResult').prop("disabled", true);
    jQuery('#textResultNotes').prop("disabled", true);
    jQuery('#textareaNotes').prop("disabled", true);
    jQuery('#textareaDescription').prop("disabled", true);
    $("#checkboxReviewed").prop("disabled", true);
    $("#checkboxAccepted").prop("disabled", true);
      
    jQuery('#buttonSaveNew').addClass(['d-none']);
    jQuery('#buttonSave').addClass(['d-none']);

}


//get coordintors QRY
function coordintors() {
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
    argument.push('');//ContactQID
    argument.push('');//top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Coordinators.asmx/Sal_CurrentCoordinator_Qry";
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
                GetContactQID(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divVisits", "before");
            }
        });

}
function GetContactQID(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {

        AlertDissmissalText(msg, cls, "#divVisits", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];

        $('#RepName').text(ContactQID_Name);
        $('#inputhiddenCordinator').val(ContactQID);

    }
}

//get Exceptions QRY
function Exceptions() {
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
    argument.push('');//top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Exceptions.asmx/Sal_Exceptions_Qry";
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
                ExceptionsView(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divVisits", "before");
            }
        });

}
function ExceptionsView(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {

        AlertDissmissalText(msg, cls, "#divVisits", "before");
        return;
    }

    $('#optgroupExceptionsoptions').remove();
    let Exceptionsoption = '<optgroup id="optgroupExceptionsoptions" label="Exceptions List">\n';

    if (rows.iData.length === 0) {
        Exceptionsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        var iQID = row["iQID"];
        var Name = row["Name"];
        Exceptionsoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Exceptionsoption += '</optgroup>';
    jQuery('#SelectException').append(Exceptionsoption);
}

//get Exceptions QRY
function Department() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    let CustomerSelection = $('#SelectCustomer').val();
    if (CustomerSelection == '' || CustomerSelection == null) {
        return;
    }

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(CustomerSelection);//ContactQID
    argument.push('');//SID   
    argument.push('');//PersonQID   
    argument.push('');//top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sal/Contact_Departments.asmx/Sal_Contact_Departments_Qry";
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
                DepartmentView(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divVisits", "before");
            }
        });

}
function DepartmentView(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {

        AlertDissmissalText(msg, cls, "#divVisits", "before");
        return;
    }

    $('#optgroupDepartmentoptions').remove();

    let Departmentoption = '<optgroup id="optgroupDepartmentoptions" label="Department List">\n';
    
    if (rows.iData.length === 0) {
        Departmentoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        var SID = row["SID"];
        var Name = row["Name"];
        Departmentoption += '<option value="' + SID + '">' + Name + '</option>\n';
    }
    Departmentoption += '</optgroup>';
    jQuery('#SelectDepartment').append(Departmentoption);
    jQuery('#SelectDepartment').select2().val(null).trigger("change");
}

//enabled add button
function plus_button()
{
    let selectedPlanButton = $('#SelectPlan').val();
    
    if (selectedPlanButton === '') {
        $('#addModelButton').prop('disabled', true);
    }
    else {
        $('#addModelButton').prop('disabled', false);
    }
}
//Rating
function Rating(name) {
    if (name == 1) {
        $("#First").addClass(['text-warning']);
        $("#Second").removeClass(['text-warning']);
        $("#Third").removeClass(['text-warning']);
        $("#Fourth").removeClass(['text-warning']);
        $("#Fifth").removeClass(['text-warning']);
        $("#inputhiddenRate").val(20);
    }
    else if (name == 2) {
        $("#First").addClass(['text-warning']);
        $("#Second").addClass(['text-warning']);
        $("#Third").removeClass(['text-warning']);
        $("#Fourth").removeClass(['text-warning']);
        $("#Fifth").removeClass(['text-warning']);
        $("#inputhiddenRate").val(40);
    }
    else if (name == 3) {
        $("#First").addClass(['text-warning']);
        $("#Second").addClass(['text-warning']);
        $("#Third").addClass(['text-warning']);
        $("#Fourth").removeClass(['text-warning']);
        $("#Fifth").removeClass(['text-warning']);
        $("#inputhiddenRate").val(60);
    }
    else if (name == 4) {
        $("#First").addClass(['text-warning']);
        $("#Second").addClass(['text-warning']);
        $("#Third").addClass(['text-warning']);
        $("#Fourth").addClass(['text-warning']);
        $("#Fifth").removeClass(['text-warning']);
        $("#inputhiddenRate").val(80);
    }
    else if (name == 5) {
        $("#First").addClass(['text-warning']);
        $("#Second").addClass(['text-warning']);
        $("#Third").addClass(['text-warning']);
        $("#Fourth").addClass(['text-warning']);
        $("#Fifth").addClass(['text-warning']);
        $("#inputhiddenRate").val(100);
    }
    else {
        $("#inputhiddenRate").val(0);
    }
}