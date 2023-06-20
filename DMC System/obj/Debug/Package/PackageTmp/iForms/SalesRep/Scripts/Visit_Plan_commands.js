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
    argument.push('');//SectorQID
    argument.push('');//top
    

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

        var SectorQID = row["SectorQID"];
        var SectorQID_Name = row["SectorQID_Name"];
        
        $('#RepName').text(ContactQID_Name);
        $('#inputhiddenCordinator').val(ContactQID);
        $('#Coordinator_Name').val(ContactQID_Name);

        $('#inputhiddenSector').val(SectorQID)
        $('#Sector_Name').val(SectorQID_Name);
    }
    Coordinator_Team();
    
}

//get Team QRY
function Coordinator_Team() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Cordinator = $('#inputhiddenCordinator').val();
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//SupervisorQID   
    argument.push('');//SID
    argument.push(Cordinator);//CoordinatorQID
    argument.push('');//top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Crd/Coordinator_Team.asmx/iCrd_Coordinator_Team_Sp_Qry";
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
                Coordinator_Team_View(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divVisits", "before");
            }
        });
}
function Coordinator_Team_View(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCoordinators", "after");
        return;
    }


    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let SupervisorQID = row["SupervisorQID"];

        $('#inputhiddenSupervisorQID').val(SupervisorQID)
    }
    getManger();
}

// get manger
function getManger() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    var SuperVisor = $('#inputhiddenSupervisorQID').val();

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID   
    argument.push(SuperVisor);//ContactQID
    argument.push('');//SectorQID
    argument.push('');//top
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
                ViewManger(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divVisits", "before");
            }
        });
}

function ViewManger(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divVisits", "after");
        return;
    }


    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let ContactQID_Name = row["ContactQID_Name"];

        $('#Manger_Name').val(ContactQID_Name)
    }
}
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

//values
function setValues() {
    let startdate = new Date($('#StartDate').val());

    let EndDate = new Date(); 
    EndDate.setDate(startdate.getDate() + 6);
    let DateString = EndDate.toDateString();
    let Datesplit = DateString.split(' ');
    let DayName = Datesplit[0];
    let Month = Datesplit[1];
    let Day = Datesplit[2];
    let Year = Datesplit[3];
    $('#EndDate').val(Day + ' ' + Month +', '+Year);
}
