
//CategoryQID
function selectCategoriesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadCategory').removeClass('d-none'); 

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By CategoryName ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Categories.asmx/iCnt_Categories_Sp_Qry";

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
                initCategoriesCommands(response.d);
                jQuery('#loadCategory').addClass('d-none'); 
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCategory", "after");
            }
        });


}   

function initCategoriesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#SelectCategory').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCategory", "after");
        return;
    }
    
    let categoryoption = '<option value="">Select Category</option>\n';
    categoryoption += '<optgroup id="optgroupcategoryoptions" label="Categories List">\n';

    if (rows.iData.length === 0) {
        categoryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CategoryName = row["CategoryName"];
        categoryoption += '<option value="' + iQID + '">' + CategoryName + '</option>\n';
    }
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').append(categoryoption);
}  
