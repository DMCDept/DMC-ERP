jQuery(window).ready(
    function () {
        InitBarCode();
    }
);

function BarCode_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#BatchLoad").removeClass(["d-none"]);

        $('#divAddBarCode').addClass(["d-none"]);
    $('#buttonAddBarCode').addClass(["d-none"]);
    $('#divLblAdd').addClass(["d-none"]);
    $('#divLblVerify').removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    let BarCode = jQuery('#inputSearch').val();
    if (BarCode === '') {
        AlertDissmissalText("Please enter BarCode First", "Danger", "#divBarCodeGrid", "before");
        return;
    }
    argument.push(BarCode);//BarCode
    argument.push(''); //ProductQID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //CopyID
    argument.push(''); //BatchQID
    argument.push(''); //BatchSID
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order
    
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/BarCodes.asmx/iWrm_BarCodes_Sp_Qry";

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
                ShowBarCodeGrid(response.d);
                $("#BatchLoad").addClass(["d-none"]);
                //var message = JSON.parse(response.d);
                //AlertDissmissalText(message.iMessage, message.iClass, "#divBarCodeGrid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBarCodeGrid", "before");
            }
        });


}

function ShowBarCodeGrid(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyBarCode').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }
    var rownumber = 1;

    var rowdetails = '';
    if (rows.iData.length !== 0) {

        $("#divLblVerify").addClass(["d-none"]);

        for (c = 0; c < rows.iData.length; ++c) {

            var row = rows.iData[c];
            var BarCode = row["BarCode"];
            var ProductQID = row["ProductQID"];
            var PackageQID = row["PackageQID"];
            var BatchQID = row["BatchQID"];
            var ProductQID_iUID = row["ProductQID_iUID"];
            var ProductQID_Name = row["ProductQID_Name"];
            var ExpiredDate = row["ExpiredDate"];
            var Lot = row["Lot"];
            var PackageQID_Name = row["PackageQID_Name"];
            var PackageQID_Quantity = row["PackageQID_Quantity"];

            rowdetails += '<tr class="align-content-center" id="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-tr">';
            rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

            rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-ProductQID_iUIDDField">' + ProductQID_iUID + '</td>';
            rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
            rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-ExpiredDateField">' + ExpiredDate + '</td>';
            rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-LotField">' + Lot + '</td>';
            rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-PackageQID_NameField">' + PackageQID_Name + '</td>';
            rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-PackageQID_QuantityField">' + PackageQID_Quantity + '</td>';

            rowdetails += '<td class="text-center">';
            //table row Controls
            rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + BarCode + "|" + ProductQID + "|" + PackageQID + "|" + BatchQID + '" onclick="BarCode_Product_Verify(this.name);" ><i class="fas fa-check"></i></a>';
            rowdetails += '<button id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + BarCode + '" onclick="SetBarCodeValue(this.name);" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="fas fa-trash-alt"></i></button>';
            //end table row
            rowdetails += '</td>';

            rownumber++;
            rowdetails += '</tr>';
        }
        $('#tbodyBarCode').append(rowdetails);
    }
    else {
        $("#divLblVerify").removeClass(["d-none"]);
    }
    

}

function BarCode_Add() {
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

    let BarCode = jQuery('#inputSearch').val();
    let Linear = "GTIN";
    let ImageURL = "";
    let ProductQID = jQuery('#SelectProduct').val();
    let UomQID = "";
    let PackageQID = jQuery('#SelectPackage').val();
    let ExtensionQID = "";
    let ValueQID = "";
    let CopyID = "";
    let BatchQID = jQuery('#SelectBatch').val();

    argument.push(BarCode);//BarCode
    argument.push(Linear);//Linear
    argument.push(ImageURL);//ImageURL
    argument.push(ProductQID);//ProductQID
    argument.push(UomQID);//UomQID
    argument.push(PackageQID);//PackageQID
    argument.push(ExtensionQID);//ExtensionQID
    argument.push(ValueQID);//ValueQID
    argument.push(CopyID);//CopyID
    argument.push(BatchQID);//BatchQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/BarCodes.asmx/iWrm_BarCodes_Sp_Ins";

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
                ShowNewBarCode(response.d);
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divBarCodeGrid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBarCodeGrid", "before");
            }
        });
}

function ShowNewBarCode(result) {

    const _response = result.replaceAll("\r\n", "");

    var rows = JSON.parse(_response);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBarCodeGrid", "before");
        return;
    }

    var rownumber = "*";
    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let BarCode = row["BarCode"];
        let ProductQID = row["ProductQID"];
        let PackageQID = row["PackageQID"];
        let BatchQID = row["BatchQID"];
        let ProductQID_iUID = row["ProductQID_iUID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let iLangProductQID_Name = row["iLangProductQID_Name"];
        let Lot = row["Lot"];
        let ExpiredDate = row["ExpiredDate"];
        let PackageQID_Name = row["PackageQID_Name"];
        let iLangPackageQID_Name = row["iLangPackageQID_Name"];
        let PackageQID_Quantity = row["PackageQID_Quantity"];


        rowdetails += '<tr class="align-content-center" id="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-ProductQID_iUIDDField">' + ProductQID_iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-ExpiredDateField">' + ExpiredDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-LotField">' + Lot + '</td>';
        rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-PackageQID_NameField">' + PackageQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-PackageQID_QuantityField">' + PackageQID_Quantity + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + BarCode + "|" + ProductQID + "|" + PackageQID + "|" + BatchQID + '" onclick="BarCode_Product_Verify(this.name);" ><i class="fas fa-check"></i></a>';
        rowdetails += '<button id ="' + BarCode + "-" + ProductQID + "-" + PackageQID + "-" + BatchQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + BarCode + '" onclick="SetBarCodeValue(this.name);" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="fas fa-trash-alt"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyBarCode').prepend(rowdetails);

}

function SetBarCodeValue(BarCode) {
    jQuery('#inputhiddenBarcode').val(BarCode);
}

function BarCode_Delete() {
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

    let BarCode = jQuery('#inputhiddenBarcode').val();
    argument.push(BarCode);//BarCode     

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/BarCodes.asmx/iWrm_BarCodes_Sp_Del";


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
                BarCode_Qry();
                jQuery('#inputSearch').val('');
                jQuery('#inputhiddenBarcode').val('');
                $('#divLblVerify').addClass(["d-none"]);
                $('#buttonAddBarCode').addClass(["d-none"]);
                $('#divLblAdd').addClass(["d-none"]);
                $('#divAddBarCode').addClass(["d-none"]);

                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divBarCodeGrid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBarCodeGrid", "before");
            }
        });

}

function BarCode_Verify() {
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

    let BarCode = jQuery('#inputSearch').val();
    argument.push(BarCode);//BarCode     
    argument.push(''); //ProductQID
    argument.push(''); //UOMQID
    argument.push(''); //PackageQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //CopyID
    argument.push(''); //BatchQID
    argument.push(''); //BatchSID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/BarCodes.asmx/iWrm_BarCodes_Sp_Verify";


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
                PostVerify(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBarCodeGrid", "before");
            }
        });

}

function BarCode_Product_Verify(Argu) {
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

    var Argus = Argu.split('|', 4);
    let BarCode = "";
    let ProductQID = "";
    let PackageQID = "";
    let BatchQID = "";

    BarCode = Argus[0];

    if (Argus[1] !== undefined && Argus[1] !== 'undefined' )
        ProductQID = Argus[1];
    if (Argus[2] !== undefined && Argus[2] !== 'undefined')
        PackageQID = Argus[2];
    if (Argus[3] !== undefined && Argus[3] !== 'undefined')
        BatchQID = Argus[3];

    argument.push(BarCode);//BarCode     
    argument.push(ProductQID); //ProductQID
    argument.push(''); //UOMQID
    argument.push(PackageQID); //PackageQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //CopyID
    argument.push(BatchQID); //BatchQID
    argument.push(''); //BatchSID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/BarCodes.asmx/iWrm_BarCodes_Sp_Verify";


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
                PostVerify(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBarCodeGrid", "before");
            }
        });
}

function PostVerify(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    AlertDissmissalText(msg, cls, "#divBarCodeGrid", "before");

    $('#divAddBarCode').removeClass(["d-none"]);
    $('#divLblAdd').removeClass(["d-none"]);
    $('#buttonAddBarCode').removeClass(["d-none"]);
}

//init
function InitBarCode() {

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
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}