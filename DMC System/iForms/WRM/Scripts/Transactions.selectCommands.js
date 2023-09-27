//GranteeQID
function selectGranteeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //jQuery('#selectedgranteeoption').remove();
    //jQuery('#optgroupgranteeoptions').remove();

    let grantee = jQuery('#SelectGrantee').val();

    if (grantee !== 'Load') {
        return;
    }

    //jQuery('#loadgranteeoption').remove();
    jQuery('#loadGrantee').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);



    var argument = [];
    argument.push('');//iQID
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//MilitaryQID
    argument.push('');//BusinessQID
    argument.push('');//BloodGroupQID
    argument.push('');//JobQID
    argument.push('');//SecondNationalityQID
    argument.push('');//ZoneQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//TemplateQID

    let ImpRep = $('#SelectImpactQID').val();
    let ImpRepSplit = ImpRep.split(',');
    //let ImpactQID = ImpRepSplit[0];
    let RepQID = ImpRepSplit[1];
    if (RepQID === null || RepQID === "undefined" || RepQID === "Select" || RepQID === "") {
        argument.push('');//RepQID
    }
    else {
        argument.push(RepQID);//RepQID
    }

    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_SelectCommands_Sp_Qry";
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
                initGranteeCommands(response.d);
                jQuery('#loadGrantee').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectGrantee", "before");
            }
        });


}

function initGranteeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupgranteeoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectGrantee", "before");
        return;
    }

    let granteeoption = '<optgroup id="optgroupgranteeoptions" label="Grantee List">\n';

    if (rows.iData.length === 0) {
        granteeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let GranteeName = row["Name"];
        granteeoption += '<option value="' + iQID + '">' + GranteeName + '</option>\n';
    }
    granteeoption += '</optgroup>';
    jQuery('#SelectGrantee').append(granteeoption);
}

function Grantee_validation() {
    let BatchQID = jQuery('#SelectBatch').val();
    $('#SelectGrantee').prop('disabled', false);
    //jQuery('#loadBatchProduct').add();
    selectGranteeCommands(BatchQID);
    $('#inputhiddenProductByBatchesQID').val(BatchQID);
}

//BatchQID
function selectBatchCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let batch = jQuery('#SelectBatch').val();

    if (batch !== 'Load') {
        return;
    }

    jQuery('#loadBatchOption').remove();

    jQuery('#loadBatch').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID  
    argument.push('');//WarehouseQID
    argument.push('');//VendorQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Description ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Qry";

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
                initBatchCommands(response.d);
                jQuery('#loadBatch').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBatch", "before");
            }
        });


}

function initBatchCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBatch", "before");
        return;
    }

    let batchoption = '<optgroup id="optgroupbatchoptions" label="Batch List">\n';

    if (rows.iData.length === 0) {
        batchoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let BatchDescription = row["Description"];
        batchoption += '<option value="' + iQID + '">' + BatchDescription + '</option>\n';
    }
    batchoption += '</optgroup>';
    jQuery('#SelectBatch').append(batchoption);
}

//Batchproduct

function selectBatchCommands2() {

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
    argument.push(''); //BatchQID
    argument.push(''); //SID
    argument.push(''); //BarCode
    argument.push(''); //ProductQID
    argument.push(''); //CopySID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //WarehouseQID
    argument.push(''); //VendorQID
    argument.push(''); //CountryQID
    argument.push(''); //TransactionQID
    argument.push(''); //DetailID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push('Order By ExpiredDate ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Qry";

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
                initBatchCommand2(response.d);
                jQuery('#loadBatch').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBatch", "before");
            }
        });


}
function initBatchCommand2(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBatch", "before");
        return;
    }

    let batchoption = '<optgroup id="optgroupbatchoptions" label="Batch List">\n';

    if (rows.iData.length === 0) {
        batchoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let BatchQID = row.BatchQID;
        let SID = row.SID;
        //jQuery('#SelectBatch').val(BatchQID);

        let Lot = row.Lot;
        let ExpiredDate = row.ExpiredDate;
        let ExpiredDateSplit = ExpiredDate;
        let d = ExpiredDateSplit.split("-");
        let ExpiredDateNewForm = d[0] + '.' + d[1] + '.' + d[2];

        //let BatchQID_BatID = row.BatchQID_BatID;
        let BatchQID_iUID = row.BatchQID_iUID;
        let BatchQID_iVID = row.BatchQID_iVID;
        batchoption = '<option value="' + BatchQID + ',' + SID + '">' + BatchQID_iUID + '-(' + BatchQID_iVID + ')-' + Lot + '-(' + ExpiredDateNewForm + ')' + '</option>\n';

    }
    batchoption += '</optgroup>';
    jQuery('#SelectBatch').append(batchoption);

}