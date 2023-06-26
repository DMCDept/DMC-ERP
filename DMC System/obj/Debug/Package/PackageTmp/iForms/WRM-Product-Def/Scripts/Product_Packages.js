jQuery(window).ready(
    function () {
        InitProduct_Package();
    }
);

//Save
function Product_Packages_Save() {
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

    let ProductQID = jQuery('#SelectProduct').val();
    let PackageQID = '';
    let event = '';

    if ($('#inputhiddenProduct_Package').val() === '') {
        argument.push(ProductQID);//ProductQID   0
        PackageQID = jQuery('#SelectPackage').val();
        argument.push(PackageQID);//PackageQID   1
        event = 'Insert';
    }
    else {
        argument.push(ProductQID);//ProductQID  0
        argument.push(ProductQID);//ProductQIDOld 1
        PackageQID = $('#inputhiddenProduct_Package').val();
        argument.push(PackageQID);//PackageQID  2
        argument.push(PackageQID);//PackageQIDOld 3
        event = 'Update';
    }
    getProductName(ProductQID);
    getPackageName(PackageQID);
       
    argument.push(''); //ImageUrl 4

    let Weight = jQuery('#inputWeight').val();
    argument.push(Weight);//Weight    5

    let Quantity = jQuery('#inputQuantity').val();
    argument.push(Quantity);//Quantity    6


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if ($('#inputhiddenProduct_Package').val() === '') {    
        srv = "/iServices/Core/Wrm/Product_Packages.asmx/iWrm_Product_Packages_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Product_Packages.asmx/iWrm_Product_Packages_Sp_Upd";
    }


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
                if ($('#inputhiddenProduct_Package').val() === '') ShowNewProduct_Package(response.d);
                else UpdateProduct_PackageRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Product Package Saved Successfully!', "Success", "#divProduct_Package", "before");
                else AlertDissmissalText('Product Package Updated Successfully!', "Success", "#divProduct_Package", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Package", "before");
            }
        });
}

function getProductName(ProductQID) {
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
    argument.push(ProductQID); //iQID
    argument.push(''); //RootQID
    argument.push(''); //ExtensionQID
    argument.push(''); //TypeQID
    argument.push(''); //CategoryQID
    argument.push(''); //ClassQID
    argument.push(''); //SeasonQID
    argument.push(''); //FamilyQID
    argument.push(''); //BrandQID
    argument.push(''); //MaterialQID
    argument.push(''); //DegreeQID
    argument.push(''); //VendorQID
    argument.push(''); //OriginQID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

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
                initProductName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Package", "before");
            }
        });
}

function initProductName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Package", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ProductQID = row["iQID"];
    var ProductQID_Name = row["Name"];

    $('#inputhiddenProductName').val(ProductQID_Name); 
} 

function getPackageName(PackageQID) {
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
    argument.push(PackageQID);//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Packages.asmx/iWrm_Packages_Sp_Qry";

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
                initPackageName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Package", "before");
            }
        });


}

function initPackageName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Package", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var PackageQID = row["iQID"];
    var PackageQID_Name = row["Name"];

    $('#inputhiddenPackageName').val(PackageQID_Name);
}

function ShowNewProduct_Package(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Package", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let ProductQID = row["ProductQID"];
        let PackageQID = row["PackageQID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let PackageQID_Name = row["PackageQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ProductQID + '-' + PackageQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + PackageQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + PackageQID + '-PackageQID_NameField">' + PackageQID_Name + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + PackageQID + '" onclick="Product_Packages_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + PackageQID + '" onclick="Product_Packages_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyProduct_Package').prepend(newrowdetails);

}

function UpdateProduct_PackageRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var ProductQID = row[0];
    var PackageQID = row[2];
    
    $('#inputhiddenProduct').val(ProductQID);
    $('#inputhiddenProduct_Package').val(PackageQID);
    var UpdRow = jQuery('#' + ProductQID + '-' + PackageQID + '-tr');

    var ProductQID_Name = $('#inputhiddenProductName').val();
    var PackageQID_Name = $('#inputhiddenPackageName').val();
    

    UpdRow.find('#' + ProductQID + '-' + PackageQID + '-ProductQID_NameField').text(ProductQID_Name);
    UpdRow.find('#' + ProductQID + '-' + PackageQID + '-PackageQID_NameField').text(PackageQID_Name);
}

//Delete
function Product_Packages_Delete() {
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


    let ProductQID = $('#inputhiddenProduct').val();
    let PackageQID = $('#inputhiddenProduct_Package').val();


    argument.push(ProductQID);//ProductQID 
    argument.push(PackageQID);//PackageQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Product_Packages.asmx/iWrm_Product_Packages_Sp_Del";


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
                $('#inputhiddenProduct_Package').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Product Package, it is Already Used!', "Danger", "#divProduct_Package", "before");
                else {
                    Product_Packages_Qry('Search');
                    AlertDissmissalText('Product Package Deleted Successfully!', "Warning", "#divProduct_Package", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Package", "before");
            }
        });

}

function DeleteProduct_Package(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Package", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ProductQID = row["ProductQID"];
    let PackageQID = row["PackageQID"];
    $('#inputhiddenProduct').val(ProductQID);    
    $('#inputhiddenProduct_Package').val(PackageQID);

}

//Qry
function Product_Packages_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Product_PackagesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//ProductQID 
    argument.push('');//PackageQID 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Packages.asmx/iWrm_Product_Packages_Sp_Qry";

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
                ShowProduct_PackageResults(response.d);
                ShowProduct_Package(response.d);
                $("#Product_PackagesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Package", "before");
            }
        });


}

function ShowProduct_PackageResults(result) {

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
        AlertDissmissalText(msg, cls, "#divProduct_Package", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowProduct_Package(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProduct_Package').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Package", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let ProductQID = row["ProductQID"];
        let PackageQID = row["PackageQID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let PackageQID_Name = row["PackageQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ProductQID + '-' + PackageQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + PackageQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + PackageQID + '-PackageQID_NameField">' + PackageQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + PackageQID + '" onclick="Product_Packages_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + PackageQID + '" onclick="Product_Packages_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyProduct_Package').append(rowdetails);

}

//View
function Product_Packages_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ProductQID = Argus[0];
    let PackageQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ProductQID);//ProductQID
    argument.push(PackageQID);//PackageQID  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Packages.asmx/iWrm_Product_Packages_Sp_Qry";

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
                    ViewProduct_Package(response.d);
                    ViewSelectCommands(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteProduct_Package(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Package", "before");
            }
        });
}

function ViewProduct_Package(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Package", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    let ProductQID = row["ProductQID"];
    let PackageQID = row["PackageQID"];
    let ImageUrl = row["ImageUrl"];
    let Weight = row["Weight"];
    let Quantity = row["Quantity"];
    let iAccountQID = row["iAccountQID"];
    let ProductQID_Name = row["ProductQID_Name"];
    let PackageQID_Name = row["PackageQID_Name"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
       
    $('#inputhiddenProduct_Package').val(PackageQID);
    $('#inputhiddenProductName').val(ProductQID_Name);
    $('#inputhiddenPackageName').val(PackageQID_Name);

    //basictab     
    //jQuery('#inputImageUrl').val(ImageUrl);
    jQuery('#inputWeight').val(Weight);
    jQuery('#inputQuantity').val(Quantity);
       
   
    //systemtab
    jQuery('#labelPackageQID').text(PackageQID);
    jQuery('#labelProductQID').text(ProductQID);
    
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

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Package", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let ProductQID = row["ProductQID"];
    let ProductQID_Name = row["ProductQID_Name"];
    let PackageQID = row["PackageQID"];
    let PackageQID_Name = row["PackageQID_Name"];
            
           let productoption = '<optgroup id="optgroupSelectedproductoptions" label="Selected Product">\n';
            productoption += '<option value="' + ProductQID + '">' + ProductQID_Name + '</option>\n';
            productoption += '</optgroup>';
              jQuery('#SelectProduct').prepend(productoption);
            jQuery('#SelectProduct').val(ProductQID);
            $("#SelectProduct").select2().on('select2:select', function (evt) {
              $(this).attr("title", $(this).val());
            });


            let packageoption = '<optgroup id="optgroupSelectedpackageoptions" label="Selected Package">\n';
            packageoption += '<option value="' + PackageQID + '">' + PackageQID_Name + '</option>\n';
            packageoption += '</optgroup>';
            jQuery('#SelectPackage').prepend(packageoption);
           jQuery('#SelectPackage').val(PackageQID);
            $("#SelectPackage").select2().on('select2:select', function (evt) {
               $(this).attr("title", $(this).val());
            });



}

//Clear
function clearForm() {
    //jQuery('#inputImageUrl').val('');
    jQuery('#inputWeight').val('');
    jQuery('#inputQuantity').val('');

    jQuery('#SelectProduct').val('');
    $("#SelectProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedproductoptions").remove();
    
    jQuery('#SelectPackage').val('');
    $("#SelectPackage").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedpackageoptions").remove();
    $("#optgrouppackageoptions").remove();

    
    $('#inputhiddenProduct_Package').val('');
}

//init
function InitProduct_Package() {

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
                Product_Packages_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

