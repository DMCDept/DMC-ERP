
//BusinessQID
function selectBusinessCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let business = jQuery('#SelectBusiness').val();

    if (business !== 'Load') {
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
    argument.push('');//BusinessQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Business.asmx/iCnt_Business_Sp_Qry";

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
                initBusinessCommands(response.d);
                $("#loadBusiness").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBusiness", "after");
            }
        });


}

function initBusinessCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBusiness", "after");
        return;
    }
    
    let businessoption = '<optgroup id="optgroupbusinessoptions" label="Business List">\n';

    if (rows.iData.length === 0) {
        businessoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let BusinessName = row["Name"];
        businessoption += '<option value="' + iQID + '">' + BusinessName + '</option>\n';
    }
    businessoption += '</optgroup>';
    jQuery('#SelectBusiness').append(businessoption);
}

function initBusinessQID(argu) {
    jQuery('#labelBusinessQID').text(argu);
    if (argu !== "Load") getBusinessName(argu);
    if (argu === "Load") {
        jQuery('#labelBusinessQID').text('Please Select BusinessQID');
        $("#loadBusiness").removeClass(["d-none"]);
    }
}

function getBusinessName(iQID) {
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
    argument.push(iQID);//iQID
    argument.push('');//BusinessQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Business.asmx/iCnt_Business_Sp_Qry";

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
                initBusinessName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBusiness", "after");
            }
        });


}

function initBusinessName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBusiness", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var BusinessQID = row["iQID"];
    var BusinessQID_Name = row["Name"];

    $('#inputhiddenBusinessName').val(BusinessQID_Name);
}
