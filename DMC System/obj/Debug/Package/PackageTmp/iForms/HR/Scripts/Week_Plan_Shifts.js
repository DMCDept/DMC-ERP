//shift options
function Shift_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let shift = jQuery('#SelectShift').val();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Shifts.asmx/HR_Att_Shift_Qry";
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
                initShiftCommands(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectShift", "before");
            }
        });


}
function initShiftCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectShift", "after");
        return;
    }

    let shiftoption = '<optgroup id="optgroupshiftoptions" label="Shift List">\n';

    if (rows.iData.length === 0) {
        shiftoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ShiftName = row["Name"];
        shiftoption += '<option value="' + iQID + '">' + ShiftName + '</option>\n';
    }
    shiftoption += '</optgroup>';
    jQuery('#SelectShift').append(shiftoption);
}

//QRY week plan shift
function week_plan_shift(iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(iQID);//PlanQID
    argument.push('');//ShiftQID
    argument.push('');//DayRef
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Week_Plan_Shifts.asmx/HR_Att_Week_Plan_Shift_Qry";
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
                ShowWeekPlans_shift(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWeek_Plans_Grid", "before");
            }
        });


}
function ShowWeekPlans_shift(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyWeek_Plans_shift').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWeek_Plans_Grid", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var PlanQID = row["PlanQID"];
        var ShiftQID = row["ShiftQID"];
        var In = row["In"];
        var Out = row["Out"];
        var DayRef = row["DayRef"];
        var ShiftQID_Name = row["ShiftQID_Name"]
        rowdetails += '<tr class="align-content-center" id="' + PlanQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + PlanQID + '-ShiftQID_NameField">' + ShiftQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + PlanQID + '-DayRefField">' + DayRef + '</td>';
        rowdetails += '<td class="align-middle" id ="' + PlanQID + '-InField">' + In + '</td>';
        rowdetails += '<td class="align-middle" id ="' + PlanQID + '-OutField">' + Out + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name ="' + PlanQID + ',' + ShiftQID + ',' + DayRef + '" onclick="Week_Plans_Shift_Delete(this.name)" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyWeek_Plans_shift').append(rowdetails);

}
//save
function saveWeekplanShift() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    var iQID = jQuery('#inputhiddeniQID').val();
    var argument = [];

    argument.push(iQID) //planQID

    let SelectShift = jQuery('#SelectShift').val();
    argument.push(SelectShift); //ShiftQID

    let DayRef= jQuery('#inputDayRefDateTime').val();
    argument.push(DayRef);//DayRef

    argument.push('00:00');//Start

    argument.push('00:00');//End

    let checkboxin = '';
    if ($("#checkboxIn").is(':checked'))
        checkboxin = true;
    else
        checkboxin = false;
    argument.push(checkboxin);//in

    let checkboxout = '';
    if ($("#checkboxOut").is(':checked'))
        checkboxout = true;
    else
        checkboxout = false;
    argument.push(checkboxout); //out

    argument.push(''); //notes


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Week_Plan_Shifts.asmx/HR_Att_week_plan_shift_Ins";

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
                week_plan_shift(iQID);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWeek_Plans_Grid", "before");
            }
        }
    );
}

//delete
function Week_Plans_Shift_Delete(PlanQID) {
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
    var str = PlanQID;
    var array = str.split(",");
    argument.push(array[0]);//PlanQID
    argument.push(array[1]);//ShiftQID
    argument.push(array[2]);//DayRef
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/HR/Att/Week_Plan_Shifts.asmx/HR_Att_week_plan_shift_del";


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
                week_plan_shift(PlanQID);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWeek_Plans_Grid", "before");
            }
        });
}
