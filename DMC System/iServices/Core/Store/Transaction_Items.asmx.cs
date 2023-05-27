using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Store
{
    /// <summary>
    /// Summary description for Transaction_Items
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transaction_Items : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transaction_Items()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPOS_Transactions_Items_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? ReasonQID = null;
            if (Data[3].Length != 0)
                ReasonQID = new Guid(Data[3]);

            System.Guid? ItemQID = null;
            if (Data[4].Length != 0)
                ItemQID = new Guid(Data[4]);

            System.Int32? CopyID = null;
            if (Data[5].Length != 0)
                CopyID = Convert.ToInt32(Data[5]);

            System.Guid? UomQID = null;
            if (Data[6].Length != 0)
                UomQID = new Guid(Data[6]);

            System.Guid? PackageQID = null;
            if (Data[7].Length != 0)
                PackageQID = new Guid(Data[7]);

            System.Guid? BatchID = null;
            if (Data[8].Length != 0)
                BatchID = new Guid(Data[8]);

            System.Int32? BatchSID = null;
            if (Data[9].Length != 0)
                BatchSID = Convert.ToInt32(Data[9]);

            System.Guid? SalesmenQID = null;
            if (Data[10].Length != 0)
                SalesmenQID = new Guid(Data[10]);

            System.Guid? ExtensionQID = null;
            if (Data[11].Length != 0)
                ExtensionQID = new Guid(Data[11]);

            System.Guid? ValueQID = null;
            if (Data[12].Length != 0)
                ValueQID = new Guid(Data[12]);

            System.Guid? WarehouseQID = null;
            if (Data[13].Length != 0)
                WarehouseQID = new Guid(Data[13]);

            System.Guid? PriceTierQID = null;
            if (Data[14].Length != 0)
                PriceTierQID = new Guid(Data[14]);

            System.Guid? ManualDiscountQID = null;
            if (Data[15].Length != 0)
                ManualDiscountQID = new Guid(Data[15]);

            System.Guid? CustomerDiscountQID = null;
            if (Data[16].Length != 0)
                CustomerDiscountQID = new Guid(Data[16]);

            System.Guid? PromotionQID = null;
            if (Data[17].Length != 0)
                PromotionQID = new Guid(Data[17]);

            System.Guid? PromotionDiscountQID = null;
            if (Data[18].Length != 0)
                PromotionDiscountQID = new Guid(Data[18]);

            System.Guid? TaxQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                TaxQID = new Guid(Data[19]);

            System.Guid? OriginalRegisterQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                OriginalRegisterQID = new Guid(Data[20]);

            System.Guid? OriginalTransactionQID = null;
            if (Data[21].Length != 0)
                OriginalTransactionQID = new Guid(Data[21]);

            System.Int32? OriginalSID = null;
            if (Data[22].Length != 0)
                OriginalSID = Convert.ToInt32(Data[22]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[23].Length != 0)
                Top = Data[23];

            System.String Where = null;
            if (Data[24].Length != 0)
                Where = Data[24];


            System.String Keyword = null;
            if (Data[25].Length != 0)
                Keyword = Data[25];


            System.String Order = null;
            if (Data[26].Length != 0)
                Order = Data[26];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Store.POS_Transaction_Items transaction_Items = new iCore.Store.POS_Transaction_Items(Hallmark);


            #region Transaction_Items
            try
            {
                #region POS_Transaction_Items_Sp_Qry_Standard  

                transaction_Items.POS_Transaction_Items_Sp_Qry_Standard(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    RegisterQID,
                    TransactionQID,
                    SID,
                    ReasonQID,
                    ItemQID,
                    CopyID,
                    UomQID,
                    PackageQID,
                    BatchID,
                    BatchSID,
                    SalesmenQID,
                    ExtensionQID,
                    ValueQID,
                    WarehouseQID,
                    PriceTierQID,
                    ManualDiscountQID,
                    CustomerDiscountQID,
                    PromotionQID,
                    PromotionDiscountQID,
                    TaxQID,
                    OriginalRegisterQID,
                    OriginalTransactionQID,
                    OriginalSID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
                #endregion

                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transaction_Items.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Items.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Total") || 
                        dc.ColumnName.Contains("Generated") ||
                        dc.ColumnName.Contains("Available") ||
                        dc.ColumnName.Contains("Manual") ||
                        dc.ColumnName.Contains("Percentage") ||
                        dc.ColumnName.Contains("After") ||
                        dc.ColumnName.Contains("Before") ||
                        dc.ColumnName == "Quantity" ||
                        dc.ColumnName == "Price" ||
                        dc.ColumnName == "NetPrice" ||
                        dc.ColumnName == "TotalDiscount" ||
                        dc.ColumnName == "TotalDiscountPercentage" ||
                        dc.ColumnName == "ItemTaxes" ||
                        dc.ColumnName == "TaxPercentage" ||
                        dc.ColumnName == "TaxPercentage" ||
                        dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            //#region TotalRecordsNo
            //int TotalRecordsNo = 0;

            //try
            //{
            //    #region POS_Transactions_Fn_Count  
            //    TotalRecordsNo = transaction_Items.POS_Transaction_Items_Fn_Count(null, null, null);
            //    #endregion
            //}
            //catch (Exception e)
            //{
            //    result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
            //    return result;
            //}


            //#endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region POS_Transaction_Items_Sp_Qry_Standard
                transaction_Items.POS_Transaction_Items_Sp_Qry_Count_Standard(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    RegisterQID,
                                    TransactionQID,
                                    SID,
                                    ReasonQID,
                                    ItemQID,
                                    CopyID,
                                    UomQID,
                                    PackageQID,
                                    BatchID,
                                    BatchSID,
                                    SalesmenQID,
                                    ExtensionQID,
                                    ValueQID,
                                    WarehouseQID,
                                    PriceTierQID,
                                    ManualDiscountQID,
                                    CustomerDiscountQID,
                                    PromotionQID,
                                    PromotionDiscountQID,
                                    TaxQID,
                                    OriginalRegisterQID,
                                    OriginalTransactionQID,
                                    OriginalSID,
                                    iAccountQID,
                                    iUser,
                                    ref iMessage,
                                    ref iMessageText,
                                    Where,
                                    Keyword,
                                    ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            //List<System.Xml.XmlNode> langs = languages.GetLanguages();

            //#region langs

            //List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            //Dictionary<string, string> langrow;

            //foreach (System.Xml.XmlNode l in langs)
            //{
            //    langrow = new Dictionary<string, string>();
            //    langrow.Add("NodeName", l.Name);
            //    langrow.Add("Name", l.Attributes["Name"].Value);
            //    langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
            //    langrow.Add("Class", l.Attributes["Class"].Value);
            //    langrow.Add("Icon", l.Attributes["Icon"].Value);
            //    langrow.Add("NativeName", l.Attributes["NativeName"].Value);
            //    langsrows.Add(langrow);
            //}
            //#endregion



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            //result += ",\"iDataLang\":";
            //result += Js.Serialize(langsrows);
            //result += ",\"TotalRecordsNo\":";
            //result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "RegisterQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "SID": result = true; break;
                case "ReasonQID": result = true; break;
                case "DateTime": result = true; break;
                case "BarCode": result = true; break;
                case "ItemQID": result = true; break;
                case "ItemName": result = true; break;
                case "Decimal": result = true; break;
                case "CopyID": result = true; break;
                case "OriginNumber": result = true; break;
                case "UomQID": result = true; break;
                case "UomQuantity": result = true; break;
                case "PackageQID": result = true; break;
                case "PackageQuantity": result = true; break;
                case "BatchID": result = true; break;
                case "BatchSID": result = true; break;
                case "SalesmenQID": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "ValueSeries": result = true; break;
                case "Quantity": result = true; break;
                case "GeneratedQuantity": result = true; break;
                case "AvailableQuantity": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TotalQuantity": result = true; break;
                case "WarehouseQID": result = true; break;
                case "OnHandQuantity": result = true; break;
                case "ForecastOnHandQuantity": result = true; break;
                case "PriceTierQID": result = true; break;
                case "Price": result = true; break;
                case "ManualPrice": result = true; break;
                case "ManualDiscountQID": result = true; break;
                case "ManualDiscountPercentage": result = true; break;
                case "ManualDiscount": result = true; break;
                case "CustomerDiscountQID": result = true; break;
                case "CustomerDiscountPercentage": result = true; break;
                case "CustomerDiscount": result = true; break;
                case "PromotionQID": result = true; break;
                case "PromotionDiscountQID": result = true; break;
                case "PromotionDiscountPercentage": result = true; break;
                case "PromotionDiscount": result = true; break;
                case "TotalDiscountPercentage": result = true; break;
                case "TotalDiscount": result = true; break;
                case "TaxQID": result = true; break;
                case "TaxPercentage": result = true; break;
                case "ItemTaxes": result = true; break;
                case "UnitCost": result = true; break;
                case "ExtraCost": result = true; break;
                case "TotalCost": result = true; break;
                case "NetPrice": result = true; break;
                case "NetTotalPrice": result = true; break;
                case "NetPriceAfterTax": result = true; break;
                case "NetTotalPriceAfterTax": result = true; break;
                case "Description": result = true; break;
                case "IsError": result = true; break;
                case "IsFreeTax": result = true; break;
                case "OriginalRegisterQID": result = true; break;
                case "OriginalTransactionQID": result = true; break;
                case "OriginalSID": result = true; break;
                //case "iAccountQID": result = true; break;
                //case "iEntry": result = true; break;
                //case "iEntryTime": result = true; break;
                //case "iEntrySystem": result = true; break;
                //case "iEntryDevice": result = true; break;
                //case "iModify": result = true; break;
                //case "iModifyTime": result = true; break;
                //case "iModifySystem": result = true; break;
                //case "iModifyDevice": result = true; break;
                case "TotalPrice": result = true; break;
                case "UnitPrice": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "CopyID_OriginNumber": result = true; break;
                case "ValueQID_Series": result = true; break;
                case "PackageQID_Quantity": result = true; break;
                case "UomQID_Quantity": result = true; break;
                case "ItemQID_Name": result = true; break;
                case "ItemQID_Description": result = true; break;
                case "ItemQID_iUID": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                case "ManualDiscountQID_Description": result = true; break;
                case "CustomerDiscountQID_Description": result = true; break;
                case "PromotionDiscountQID_Description": result = true; break;
                case "PromotionQID_Description": result = true; break;
                case "TaxQID_Description": result = true; break;
                case "OriginalSID_Description": result = true; break;
                case "SalesmenQID_Name": result = true; break;
                case "BatchID_Description": result = true; break;
                case "ReasonQID_Description": result = true; break;
                case "PriceTierQID_Description": result = true; break;
                case "OnHand": result = true; break;
                case "ForecastOnHand": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
