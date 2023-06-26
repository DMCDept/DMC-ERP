
jQuery(window).ready(
    function () {
        InitActivities();
    }
);
//view
function Activties_View(event, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

   // Type_Qry();
    Element_Qry();
    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    argument.push(iQID);//iQID
    argument.push('');//TypeQID
    argument.push('');//ElementQID
    argument.push('');//ShiftQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/HR_Att_Activities_Qry";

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
                    ViewAct(response.d);
                }
                if (event === 'DeleteCick')
                    Activities_delete(iQID)
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        });


}
function ViewAct(result) {
    var rows = JSON.parse(result);
    
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divActivities", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let Symbol = row["Symbol"];
    let TypeQID = row["TypeQID"];
    let Datepart = row["Datepart"];
    let Balance = row["Balance"];
    let BalanceDatepart = row["BalanceDatepart"];
    let BalancePeriod = row["BalancePeriod"];
    let BalanceValue = row["BalanceValue"];
    let MaximumValue = row["MaximumValue"];
    let MinimumValue = row["MinimumValue"];
    let Impact = row["Impact"];
    let BalanceRequestQID = row["BalanceRequestQID"];
    let BalanceFormula = row["BalanceFormula"];
    let Interval = row["Interval"];
    let KeepBalance = row["KeepBalance"];
    let KeepBalanceFormula = row["KeepBalanceFormula"];
    let ShiftSubstituted = row["ShiftSubstituted"];
    let ElementQID = row["ElementQID"];
    let SpatialTracking = row["SpatialTracking"];
    let ShiftQID = row["ShiftQID"];
    let Verify = row["Verify"];
    let StartPost = row["StartPost"];
    let EndPost = row["EndPost"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];   


    $('#inputhiddeniQID').val(iQID);

    //basictab    
    jQuery('#inputiUID').val(iUID);
    jQuery('#textareaDescription').val(Description);
    jQuery('#inputName').val(Name);
    jQuery('#inputSymbol').val(Symbol);
    
    //select tap

    //balance
    jQuery('#SelectDatepart').val(Datepart);
    jQuery('#SelectBalanceDatepart').val(BalanceDatepart);
    jQuery('#SelectBalancePeriod').val(BalancePeriod);
    jQuery('#SelectImpact').val(Impact);
    jQuery('#inputBalanceValue').val(BalanceValue);
    jQuery('#inputMaximumValue').val(MaximumValue);
    jQuery('#inputMinimumValue').val(MinimumValue);


    if (Balance === true || Balance === 'True')
        $("#checkboxBalance").prop("checked", true);
    else
        $("#checkboxBalance").prop("checked", false);


    if (KeepBalance === true || KeepBalance === 'True')
        $("#checkboxKeepBalance").prop("checked", true);
    else
        $("#checkboxKeepBalance").prop("checked", false);

    jQuery('#inputKeepBalanceFormula').val(KeepBalanceFormula);

    //rules
    //jQuery('#SelectBalanceRequest').val(BalanceRequestQID);
    //jQuery('#SelectBalanceRequest').trigger('change');

    jQuery('#SelectElementQID').val(ElementQID).trigger('change');

    jQuery('#inputBalanceFormula').val(BalanceFormula);
    jQuery('#inputInterval').val(Interval);
    jQuery('#inputStartPost').val(StartPost);
    jQuery('#inputEndPost').val(EndPost);


    if (Verify === true || Verify === 'True')
        $("#checkboxVerify").prop("checked", true);
    else
        $("#checkboxVerify").prop("checked", false);


    if (ShiftSubstituted === true || ShiftSubstituted === 'True') {
        $("#checkboxShiftSubstituted").prop("checked", true);
        Shift_Qry();
    }
    
    else
        $("#checkboxShiftSubstituted").prop("checked", false);

    jQuery('#SelectShiftQID').val(ShiftQID).trigger('change');
    if (SpatialTracking === true || SpatialTracking === 'True') {
        $("#checkboxSpatialTracking").prop("checked", true);
        
    }
        
    else
        $("#checkboxSpatialTracking").prop("checked", false);

    jQuery('#SelectShiftQID').val(ShiftQID);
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

//QRY
function Activities_Qry() {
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
    argument.push('');//TypeQID
    argument.push('');//ElementQID
    argument.push('');//ShiftQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/HR_Att_Activities_Qry";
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
                ShowActivities(response.d);
                ShowActivitiesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        });

}
function ShowActivities(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyActivities').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divActivities", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {
        
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Description + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Activties_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Activties_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyActivities').append(rowdetails);

}
function ShowActivitiesResults(result) {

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
        AlertDissmissalText(msg, cls, "#divActivities", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//Qry shift
function Shift_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let SpatialTracking = '';
    if ($("#checkboxSpatialTracking").is(':checked'))
        SpatialTracking = true;
    else
        SpatialTracking = false;

    if (SpatialTracking !== true) {
        $("#SelectShiftQID").empty();
        $("#SelectShiftQID").append('<option value="">Select Shift</option>');
        $("#act_shift_tab").addClass(["disabled"]);
        return;
    }
    $("#act_shift_tab").removeClass(["disabled"]);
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
                select_shift(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectShiftQID", "before");
            }
        });
}
function select_shift(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectShiftQID", "after");
        return;
    }

    let Shiftoption = '<optgroup id="optgroupShiftoptions" label="Shift List">\n';

    if (rows.iData.length === 0) {
        typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ShiftName = row["Name"];
        Shiftoption += '<option value="' + iQID + '">' + ShiftName + '</option>\n';
    }
    Shiftoption += '</optgroup>';
    jQuery('#SelectShiftQID').append(Shiftoption);
}

//QRY Element
function Element_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    $("#loadElement").removeClass(["d-none"]);
    var cred;
   
    $("#loadElement").addClass(["d-none"]);
     

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    argument.push('');//iQID 
    argument.push('');//TypeQID 
    argument.push('');//CurrencyQID 
    argument.push('');//PayrollQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Qry";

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
                select_Element(response.d);
                $("#loadElement").addClass(["d-none"]);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectElementQID", "before");
            }
        });
}
function select_Element(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectElementQID", "after");
        return;
    }

    let Elementoption = '<optgroup id="optgroupElementoptions" label="Element List">\n';

    if (rows.iData.length === 0) {
        Elementoption += '<option value=""> No Data To Provide</option>\n';
    }

    jQuery('#optgroupElementoptions').remove();

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        Elementoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Elementoption += '</optgroup>';
    jQuery('#SelectElementQID').append(Elementoption);
}

//QRY Type
function Type_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    //$("#loadBalance").removeClass(["d-none"]);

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
    var srv = "/iServices/Core/HrE/HR/Att/Activity_Types.asmx/HR_Att_Activity_Types_Qry";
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
                select_Type(response.d);
                $("#loadType").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectType", "before");
            }
        });

}
function select_Type(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "after");
        return;
    }

    let typeoption = '<optgroup id="optgrouptypeoptions">\n';

    if (rows.iData.length === 0) {
        typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    jQuery('#optgrouptypeoptions').remove();

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        typeoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    typeoption += '</optgroup>';
    jQuery('#SelectType').append(typeoption);
}

//save or update
function saveorupdate(){
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        Activities_save();
    }
    else {
        Activities_update();
    }
}

//save
function Activities_save() {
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

    argument.push(''); //iQID 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID 1

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name 2

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description); //Description 3

    let Symbol = jQuery('#inputSymbol').val();
    argument.push(Symbol);//symbol 4

    //let TypeQID = jQuery('#SelectType').val();
    //argument.push(TypeQID); //TypeQID 5
    argument.push(''); //TypeQID 5

    let Datepart = jQuery('#SelectDatepart').val();
    argument.push(Datepart); //Datepart 6

    let Balance = '';
    if ($("#checkboxBalance").is(':checked'))
        Balance = true;
    else
        Balance = false;
    argument.push(Balance); //Balance  7

    let BalanceDatepart = jQuery('#SelectBalanceDatepart').val();
    argument.push(BalanceDatepart); //BalanceDatepart 8


    let BalancePeriod = jQuery('#SelectBalancePeriod').val();
    argument.push(BalancePeriod); //BalancePeriod 9

    let BalanceValue = jQuery('#inputBalanceValue').val();
    argument.push(BalanceValue); //BalanceValue 10

    let MaximumValue = jQuery('#inputMaximumValue').val();
    argument.push(MaximumValue); //MaximumValue 11

    let MinimumValue = jQuery('#inputMinimumValue').val();
    argument.push(MinimumValue); //MinimumValue 12

    let Impact = jQuery('#SelectImpact').val();
    argument.push(Impact); //Impact 13

    //let BalanceRequestQID = jQuery('#SelectBalanceRequest').val();
    //argument.push(BalanceRequestQID); //BalanceRequestQID 14
    argument.push(''); //BalanceRequestQID //14

    let BalanceFormula = jQuery('#inputBalanceFormula').val();
    argument.push(BalanceFormula); //BalanceFormula 15

    let Interval = jQuery('#inputInterval').val();
    argument.push(Interval); //Interval 16

    let KeepBalance = '';
    if ($("#checkboxKeepBalance").is(':checked'))
        KeepBalance = true;
    else
        KeepBalance = false;
    argument.push(KeepBalance); //KeepBalance 17

    let KeepBalanceFormula = jQuery('#inputKeepBalanceFormula').val();
    argument.push(KeepBalanceFormula); //KeepBalanceFormula 18

    let ShiftSubstituted = '';
    if ($("#checkboxShiftSubstituted").is(':checked'))
        ShiftSubstituted = true;
    else
        ShiftSubstituted = false;
    argument.push(ShiftSubstituted); //ShiftSubstituted 19

    let ElementQID = jQuery('#SelectElementQID').val();
    argument.push(ElementQID); //ElementQID   20

    let SpatialTracking = '';
    if ($("#checkboxSpatialTracking").is(':checked'))
        SpatialTracking = true;
    else
        SpatialTracking = false;
    argument.push(SpatialTracking); //SpatialTracking  21


    let ShiftQID = jQuery('#SelectShiftQID').val();
    argument.push(ShiftQID); //ShiftQID  22

    let Verify = '';
    if ($("#checkboxVerify").is(':checked'))
        Verify = true;
    else
        Verify = false;
    argument.push(Verify); //Verify 23

    let StartPost = jQuery('#inputStartPost').val();
    argument.push(StartPost); //StartPost 24

    let EndPost = jQuery('#inputEndPost').val();
    argument.push(EndPost); //EndPost 25

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/HR_Att_Activities_Ins";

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
                ShowNewAct(response.d);
                AlertDissmissalText('Activity Saved Successfully!', "Success", "#divActivities", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        }
    );

}
function ShowNewAct(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';


    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Activties_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Activties_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyActivities').prepend(newrowdetails);

}

//update
function Activities_update() {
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
    argument.push(iQID); //iQIDOld 1

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID 2

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name 3

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description); //Description 4

    let Symbol = jQuery('#inputSymbol').val();
    argument.push(Symbol);//symbol 5

    //let TypeQID = jQuery('#SelectType').val();
    //argument.push(TypeQID); //TypeQID 6

    argument.push(''); //TypeQID 6

    let Datepart = jQuery('#SelectDatepart').val();
    argument.push(Datepart); //Datepart 7

    let Balance = '';
    if ($("#checkboxBalance").is(':checked'))
        Balance = true;
    else
        Balance = false;
    argument.push(Balance); //Balance  8

    let BalanceDatepart = jQuery('#SelectBalanceDatepart').val();
    argument.push(BalanceDatepart); //BalanceDatepart 9

    let BalancePeriod = jQuery('#SelectBalancePeriod').val();
    argument.push(BalancePeriod); //BalancePeriod 10

    let BalanceValue = jQuery('#inputBalanceValue').val();
    argument.push(BalanceValue); //BalanceValue 11

    let MaximumValue = jQuery('#inputMaximumValue').val();
    argument.push(MaximumValue); //MaximumValue 12

    let MinimumValue = jQuery('#inputMinimumValue').val();
    argument.push(MinimumValue); //MinimumValue 13

    let Impact = jQuery('#SelectImpact').val();
    argument.push(Impact); //Impact 14

    //let BalanceRequestQID = jQuery('#SelectBalanceRequest').val();
    //argument.push(BalanceRequestQID); //BalanceRequestQID 15
    argument.push(''); //BalanceRequestQID 15

    let BalanceFormula = jQuery('#inputBalanceFormula').val();
    argument.push(BalanceFormula); //BalanceFormula 16

    let Interval = jQuery('#inputInterval').val();
    argument.push(Interval); //Interval 17

    let KeepBalance = '';
    if ($("#checkboxKeepBalance").is(':checked'))
        KeepBalance = true;
    else
        KeepBalance = false;
    argument.push(KeepBalance); //KeepBalance 18

    let KeepBalanceFormula = jQuery('#inputKeepBalanceFormula').val();
    argument.push(KeepBalanceFormula); //KeepBalanceFormula 19

    let ShiftSubstituted = '';
    if ($("#checkboxShiftSubstituted").is(':checked'))
        ShiftSubstituted = true;
    else
        ShiftSubstituted = false;
    argument.push(ShiftSubstituted); //ShiftSubstituted 20

    let ElementQID = jQuery('#SelectElementQID').val();
    argument.push(ElementQID); //ElementQID  21

    let SpatialTracking = '';
    if ($("#checkboxSpatialTracking").is(':checked'))
        SpatialTracking = true;
    else
        SpatialTracking = false;
    argument.push(SpatialTracking); //SpatialTracking  22


    let ShiftQID = jQuery('#SelectShiftQID').val();
    argument.push(ShiftQID); //ShiftQID  23

    let Verify = '';
    if ($("#checkboxVerify").is(':checked'))
        Verify = true;
    else
        Verify = false;
    argument.push(Verify); //Verify 24

    let StartPost = jQuery('#inputStartPost').val();
    argument.push(StartPost); //StartPost 25

    let EndPost = jQuery('#inputEndPost').val();
    argument.push(EndPost); //EndPost 26

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/HR_Att_Activities_upd";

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
                UpdateActivityRow(argument);
                AlertDissmissalText('Activity Updated Successfully!', "Success", "#divActivities", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        }
    );

}
function UpdateActivityRow(data) {   

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddeniQID').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];
    let Description = row[4];



    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-DescriptionField').text(Description);

}

//delete
function Activities_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Act_Delete() {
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

    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/HR_Att_Activities_del";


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
                Activities_Qry();
                AlertDissmissalText("Activity Deleted Successfully!", "Warning", "#divActivities", "before");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        });
}

//clear
function cleardata() {
    $('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#textareaDescription').val('');
    jQuery('#inputName').val('');
    jQuery('#inputSymbol').val('');

    //select tap

    //balance
    jQuery('#SelectDatepart').val('');
    jQuery('#SelectBalanceDatepart').val('');
    jQuery('#SelectBalancePeriod').val('');
    jQuery('#SelectImpact').val('');
    jQuery('#inputBalanceValue').val(1);
    jQuery('#inputMaximumValue').val(1);
    jQuery('#inputMinimumValue').val(1);

    $("#checkboxBalance").prop('checked', false);

    $("#checkboxKeepBalance").prop('checked', false);

    jQuery('#inputKeepBalanceFormula').val('');

    //rules
    //$("#SelectBalanceRequest").val($("#SelectBalanceRequest option:first").val());
    //$("#SelectBalanceRequest").trigger('change');
    $("#SelectShiftQID").val($("#SelectShiftQID option:first").val());

    $("#SelectElementQID").val($("#SelectElementQID option:first").val());

    jQuery('#inputBalanceFormula').val('');
    jQuery('#inputInterval').val(1);
    jQuery('#inputStartPost').val(0);
    jQuery('#inputEndPost').val(0);

    $("#checkboxVerify").prop('checked', false);

    $("#checkboxShiftSubstituted").prop('checked', false);

    $("#checkboxSpatialTracking").prop('checked', false);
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

//QRY Act_shift
function QRY_shift_act() {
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
    argument.push('');//ActivityQID   
    argument.push('');//ShiftQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activity_Shifts.asmx/HR_Att_Activity_Shift_Qry";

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
                ShowActivityShift(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        });
}
function ShowActivityShift(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#Shift_act').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divActivities", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ActivityQID = row["ActivityQID"];
        var ShiftQID = row["ShiftQID"];
        var In = row["In"];
        var Out = row["Out"];
        var Notes = row["Notes"];

        rowdetails += '<tr class="align-content-center" id="' + ShiftQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ShiftQID + '-iUIDField">' + Notes + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ShiftQID + '-NameField">' + In + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ShiftQID + '-NameField">' + Out + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ShiftQID + '" onclick="Delete_shift_act(this.name);" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#Shift_act').append(rowdetails);

}

//Save Act_shift
function save_shift_act() {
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
    var ActivityQID = jQuery('#inputhiddeniQID').val();
    argument.push(ActivityQID); //ActivityQID

    let ShiftQID = jQuery('#SelectShiftQID').val();
    argument.push(ShiftQID); //ShiftQID

    let In = '';
    if ($("#checkboxIn").is(':checked'))
        In = true;
    else
        In = false;
    argument.push(In); //In

    let Out = '';
    if ($("#checkboxout").is(':checked'))
        Out = true;
    else
        Out = false;
    argument.push(Out); //Out

    let Notes = jQuery('#inputNote').val();
    argument.push(Notes); //Notes

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activity_Shifts.asmx/HR_Att_Activity_Shift_Ins";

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
                AlertDissmissalText('Activity Shift Saved Successfully!', "Success", "#divActivities", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        });
}

//Delete Act_shift
function Delete_shift_act(ShiftQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let ActivityQID = $('#inputhiddeniQID').val();
    var argument = [];

    argument.push(ActivityQID);//ActivityQID   
    argument.push(ShiftQID);//ShiftQID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/HR/Att/Activity_Shifts.asmx/HR_Att_Activity_Shift_del";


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
                QRY_shift_act();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        });
}

//init
function InitActivities() {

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
                jQuery('#inputhiddenCredential').val(response.d);
                Activities_Qry();
                QRY_shift_act();
                Shift_Qry();
                
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}