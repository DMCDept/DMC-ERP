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
    /// Summary description for Transaction_Funds
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transaction_Funds : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transaction_Funds()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPOS_Transaction_Funds_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? MachineQID = null;
            if (Data[3].Length != 0)
                MachineQID = new Guid(Data[3]);

            System.Guid? VoucherQID = null;
            if (Data[4].Length != 0)
                VoucherQID = new Guid(Data[4]);

            System.Guid? CouponQID = null;
            if (Data[5].Length != 0)
                CouponQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? CollectorQID = null;
            if (Data[7].Length != 0)
                CollectorQID = new Guid(Data[7]);

            System.Guid? ChartQID = null;
            if (Data[8].Length != 0)
                ChartQID = new Guid(Data[8]);

            System.Guid? EntryQID = null;
            if (Data[9].Length != 0)
                EntryQID = new Guid(Data[9]);

            System.Int32? DetailID = null;
            if (Data[10].Length != 0)
                DetailID = Convert.ToInt32(Data[10]);

            System.Guid? ReconcileRegisterQID = null;
            if (Data[11].Length != 0)
                ReconcileRegisterQID = new Guid(Data[11]);

            System.Guid? ReconcileCashierQID = null;
            if (Data[12].Length != 0)
                ReconcileCashierQID = new Guid(Data[12]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[13].Length != 0)
                Top = Data[13];

            System.String Where = null;
            if (Data[14].Length != 0)
                Where = Data[14];


            System.String Keyword = null;
            if (Data[15].Length != 0)
                Keyword = Data[15];


            System.String Order = null;
            if (Data[16].Length != 0)
                Order = Data[16];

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

            iCore.Store.POS_Transaction_Funds transaction_Funds = new iCore.Store.POS_Transaction_Funds(Hallmark);


            #region Transaction_Funds
            try
            {
                #region POS_Transaction_Funds_Sp_Qry_Standard  

                transaction_Funds.POS_Transaction_Funds_Sp_Qry_Standard(
                                                                        iSession,
                                                                        iLang,
                                                                        ref iProcess,
                                                                        RegisterQID,
                                                                        TransactionQID,
                                                                        SID,
                                                                        MachineQID,
                                                                        VoucherQID,
                                                                        CouponQID,
                                                                        CurrencyQID,
                                                                        CollectorQID,
                                                                        ChartQID,
                                                                        EntryQID,
                                                                        DetailID,
                                                                        ReconcileRegisterQID,
                                                                        ReconcileCashierQID,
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


            foreach (System.Data.DataRow dr in transaction_Funds.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Funds.Columns)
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

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            //result += ",\"ResultOfRecords\":";
            //result += ResultOfRecords.ToString();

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
                case "Sign": result = true; break;
                case "Type": result = true; break;
                case "Bank": result = true; break;
                case "BankBranch": result = true; break;
                case "ChequeNumber": result = true; break;
                case "DueDate": result = true; break;
                case "CardType": result = true; break;
                case "MachineQID": result = true; break;
                case "CardNumber": result = true; break;
                case "CardExpiry": result = true; break;
                case "CardHolder": result = true; break;
                case "VoucherQID": result = true; break;
                case "CouponQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyRateID": result = true; break;
                case "CurrencyRate": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "DateTime": result = true; break;
                case "IsFinished": result = true; break;
                case "CollectorQID": result = true; break;
                case "Source": result = true; break;
                case "ChartQID": result = true; break;
                case "EntryQID": result = true; break;
                case "DetailID": result = true; break;
                case "ReconcileRegisterQID": result = true; break;
                case "ReconcileCashierQID": result = true; break;
                //case "iAccountQID": result = true; break;
                //case "iEntrySystem": result = true; break;
                //case "iEntryDevice": result = true; break;
                //case "iModify": result = true; break;
                //case "iModifyTime": result = true; break;
                //case "iModifySystem": result = true; break;
                //case "iModifyDevice": result = true; break;
                case "TransactionQID_Description": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "CouponQID_Description": result = true; break;
                case "VoucherQID_Description": result = true; break;
                case "MachineQID_Description": result = true; break;
                case "Source_iUID": result = true; break;
                case "Source_Value": result = true; break;
                case "Source_ReconciledValue": result = true; break;
                case "Source_AvailableValue": result = true; break;
                case "Source_Description": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
