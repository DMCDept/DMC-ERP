using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;


namespace DMC_System.iServices.Core.Wrm
{
    /// <summary>
    /// Summary description for Transaction_Extra_Costs
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class Transaction_Extra_Costs : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transaction_Extra_Costs()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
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
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater

               
            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);           

            System.Guid? ShippingCurrencyQID = null;
            if (Data[2].Length != 0)
                ShippingCurrencyQID = new Guid(Data[2]);

            System.Guid? InsuranceCurrencyQID = null;
            if (Data[3].Length != 0)
                InsuranceCurrencyQID = new Guid(Data[3]);

            System.Guid? QCCurrencyQID = null;
            if (Data[4].Length != 0)
                QCCurrencyQID = new Guid(Data[4]);

            System.Guid? FreightCurrencyQID = null;
            if (Data[5].Length != 0)
                FreightCurrencyQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? iAccountQID = null;
            if (Data[7].Length != 0)
                iAccountQID = new Guid(Data[7]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Extra_Costs transactions = new iCore.Wrm.iWrm_Transaction_Extra_Costs(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = transactions.GetOrigin(WarehouseQID,
                                                    TransactionQID, ShippingCurrencyQID, InsuranceCurrencyQID, QCCurrencyQID, FreightCurrencyQID, CurrencyQID,  iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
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
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Guid? ShippingCurrencyQID = null;
            if (Data[2].Length != 0)
                ShippingCurrencyQID = new Guid(Data[2]);

            System.Guid? InsuranceCurrencyQID = null;
            if (Data[3].Length != 0)
                InsuranceCurrencyQID = new Guid(Data[3]);

            System.Guid? QCCurrencyQID = null;
            if (Data[4].Length != 0)
                QCCurrencyQID = new Guid(Data[4]);

            System.Guid? FreightCurrencyQID = null;
            if (Data[5].Length != 0)
                FreightCurrencyQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? iAccountQID = null;
            if (Data[7].Length != 0)
                iAccountQID = new Guid(Data[7]);


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Extra_Costs transactions = new iCore.Wrm.iWrm_Transaction_Extra_Costs(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                transactions.GetView(WarehouseQID, TransactionQID, ShippingCurrencyQID, InsuranceCurrencyQID, QCCurrencyQID, FreightCurrencyQID, CurrencyQID, iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + transactions.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transactions.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Extra_Costs_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Guid? ShippingCurrencyQID = null;
            if (Data[2].Length != 0)
                ShippingCurrencyQID = new Guid(Data[2]);

            System.Guid? InsuranceCurrencyQID = null;
            if (Data[3].Length != 0)
                InsuranceCurrencyQID = new Guid(Data[3]);

            System.Guid? QCCurrencyQID = null;
            if (Data[4].Length != 0)
                QCCurrencyQID = new Guid(Data[4]);

            System.Guid? FreightCurrencyQID = null;
            if (Data[5].Length != 0)
                FreightCurrencyQID = new Guid(Data[5]);
            
            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[7].Length != 0)
                Top = Data[7];

            System.String Where = null;
            if (Data[8].Length != 0)
                Where = Data[8];


            System.String Keyword = null;
            if (Data[9].Length != 0)
                Keyword = Data[9];


            System.String Order = null;
            if (Data[10].Length != 0)
                Order = Data[10];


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

            iCore.Wrm.iWrm_Transaction_Extra_Costs transactions = new iCore.Wrm.iWrm_Transaction_Extra_Costs(Hallmark);


            #region Transaction_Extra_Costs
            try
            {
               
                #region iWrm_Transaction_Extra_Costs_Sp_Qry  
                transactions.iWrm_Transaction_Extra_Costs_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
            TransactionQID, 
            ShippingCurrencyQID,
            InsuranceCurrencyQID,
            QCCurrencyQID,
            FreightCurrencyQID,
            CurrencyQID,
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


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transactions.Columns)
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
                    if (
                        dc.ColumnName.Contains("ShippingValue") ||
                        dc.ColumnName.Contains("ShippingExchangeValue") ||
                        dc.ColumnName.Contains("LocalShippingValue") ||
                        dc.ColumnName.Contains("InsuranceValue") ||
                        dc.ColumnName.Contains("InsuranceExchangeValue") ||
                        dc.ColumnName.Contains("LocalInsuranceValue") ||
                        dc.ColumnName.Contains("QCValue") ||
                        dc.ColumnName.Contains("QCExchangeValue") ||
                        dc.ColumnName.Contains("LocalQCValue") ||
                        dc.ColumnName.Contains("FreightValue") ||
                        dc.ColumnName.Contains("FreightExchangeValue") ||
                        dc.ColumnName.Contains("LocalFreightValue") ||
                        dc.ColumnName.Contains("LocalTradeValue") ||
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("VendorValue") ||
                        dc.ColumnName.Contains("CustomeValue") ||
                        dc.ColumnName.Contains("ExchangeValue") ||
                        dc.ColumnName.Contains("ForeignValue") ||
                        dc.ColumnName.Contains("ExchangeCustome") ||
                        dc.ColumnName.Contains("LocalValue") ||
                        dc.ColumnName.Contains("TransactionValue") ||
                        dc.ColumnName.Contains("ClearanceShipping") ||
                        dc.ColumnName.Contains("ClearanceInsurance") ||
                        dc.ColumnName.Contains("ClearanceQC") ||
                        dc.ColumnName.Contains("ClearanceFreight") ||
                        dc.ColumnName.Contains("ClearanceValue") ||
                        dc.ColumnName.Contains("Demurrage") ||
                        dc.ColumnName.Contains("LandingCost") ||
                        dc.ColumnName.Contains("ClearanceFees") ||
                        dc.ColumnName.Contains("VerificationFees") ||
                        dc.ColumnName.Contains("BankFees") ||
                        dc.ColumnName.Contains("LocalShipping") ||
                        dc.ColumnName.Contains("Expenses") ||
                        dc.ColumnName.Contains("OtherValues") ||
                        dc.ColumnName.Contains("TaxVAT") ||
                        dc.ColumnName.Contains("TaxWithHolding") 
                        )
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        Dec = 2;
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Extra_Costs_Sp_Qry  
                TotalRecordsNo = transactions.iWrm_Transaction_Extra_Costs_Fn_Count(WarehouseQID, TransactionQID);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Extra_Costs_Sp_Qry_Count  
                transactions.iWrm_Transaction_Extra_Costs_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID, 
                                    ShippingCurrencyQID,
                                    InsuranceCurrencyQID, 
                                    QCCurrencyQID,
                                    FreightCurrencyQID,
                                    CurrencyQID,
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


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (WarehouseQID == null && TransactionQID == null)
            {
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Extra_Costs_Sp_Ins(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.DateTime? TrDate = null;
            if (Data[2] != null && Data[2].Length != 0)
                TrDate = Convert.ToDateTime(Data[2]);

            System.String Method = null;
            if (Data[3] != null && Data[3].Length != 0)
                Method = Data[3];

            System.Guid? ShippingCurrencyQID = null;
            if (Data[4].Length != 0)
                ShippingCurrencyQID = new Guid(Data[4]);

            System.Decimal? ShippingValue = null;
            if (Data[5] != null && Data[5].Length != 0)
                ShippingValue = Convert.ToDecimal(Data[5]);

            System.Byte? ShippingExchange = null;
            if (Data[6] != null && Data[6].Length != 0)
                ShippingExchange = Convert.ToByte(Data[6]);

            System.Decimal? ShippingExchangeValue = null;
            if (Data[7] != null && Data[7].Length != 0)
                ShippingExchangeValue = Convert.ToDecimal(Data[7]);

            System.Decimal? LocalShippingValue = null;
            if (Data[8] != null && Data[8].Length != 0)
                LocalShippingValue = Convert.ToDecimal(Data[8]);

            System.Guid? InsuranceCurrencyQID = null;
            if (Data[9].Length != 0)
                InsuranceCurrencyQID = new Guid(Data[9]);

            System.Decimal? InsuranceValue = null;
            if (Data[10] != null && Data[10].Length != 0)
                InsuranceValue = Convert.ToDecimal(Data[10]);

            System.Byte? InsuranceExchange = null;
            if (Data[11] != null && Data[11].Length != 0)
                InsuranceExchange = Convert.ToByte(Data[11]);

            System.Decimal? InsuranceExchangeValue = null;
            if (Data[12] != null && Data[12].Length != 0)
                InsuranceExchangeValue = Convert.ToDecimal(Data[12]);

            System.Decimal? LocalInsuranceValue = null;
            if (Data[13] != null && Data[13].Length != 0)
                LocalInsuranceValue = Convert.ToDecimal(Data[13]);

            System.Guid? QCCurrencyQID = null;
            if (Data[14].Length != 0)
                QCCurrencyQID = new Guid(Data[14]);

            System.Decimal? QCValue = null;
            if (Data[15] != null && Data[15].Length != 0)
                QCValue = Convert.ToDecimal(Data[15]);

            System.Byte? QCExchange = null;
            if (Data[16] != null && Data[16].Length != 0)
                QCExchange = Convert.ToByte(Data[16]);

            System.Decimal? QCExchangeValue = null;
            if (Data[17] != null && Data[17].Length != 0)
                QCExchangeValue = Convert.ToDecimal(Data[17]);

            System.Decimal? LocalQCValue = null;
            if (Data[18] != null && Data[18].Length != 0)
                LocalQCValue = Convert.ToDecimal(Data[18]);

            System.Guid? FreightCurrencyQID = null;
            if (Data[19].Length != 0)
                FreightCurrencyQID = new Guid(Data[19]);

            System.Decimal? FreightValue = null;
            if (Data[20] != null && Data[20].Length != 0)
                FreightValue = Convert.ToDecimal(Data[20]);

            System.Byte? FreightExchange = null;
            if (Data[21] != null && Data[21].Length != 0)
                FreightExchange = Convert.ToByte(Data[21]);

            System.Decimal? FreightExchangeValue = null;
            if (Data[22] != null && Data[22].Length != 0)
                FreightExchangeValue = Convert.ToDecimal(Data[22]);

            System.Decimal? LocalFreightValue = null;
            if (Data[23] != null && Data[23].Length != 0)
                LocalFreightValue = Convert.ToDecimal(Data[23]);

            System.Decimal? LocalTradeValue = null;
            if (Data[24] != null && Data[24].Length != 0)
                LocalTradeValue = Convert.ToDecimal(Data[24]);

            System.Decimal? Value = null;
            if (Data[25] != null && Data[25].Length != 0)
                Value = Convert.ToDecimal(Data[25]);

            System.Guid? CurrencyQID = null;
            if (Data[26] != null && Data[26].Length != 0)
                CurrencyQID = new Guid(Data[26]);

            System.Byte? Exchange = null;
            if (Data[27] != null && Data[27].Length != 0)
                Exchange = Convert.ToByte(Data[27]);

            System.Decimal? ExchangeValue = null;
            if (Data[28] != null && Data[28].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[28]);

            System.Decimal? LocalValue = null;
            if (Data[29] != null && Data[29].Length != 0)
                LocalValue = Convert.ToDecimal(Data[29]);

            System.Decimal? TransactionValue = null;
            if (Data[30] != null && Data[30].Length != 0)
                TransactionValue = Convert.ToDecimal(Data[30]);

            System.Guid? ClearanceCurrencyQID = null;
            if (Data[31] != null && Data[31].Length != 0)
                ClearanceCurrencyQID = new Guid(Data[31]);

            System.Decimal? ClearanceShipping = null;
            if (Data[32] != null && Data[32].Length != 0)
                ClearanceShipping = Convert.ToDecimal(Data[32]);

            System.Decimal? ClearanceInsurance = null;
            if (Data[33] != null && Data[33].Length != 0)
                ClearanceInsurance = Convert.ToDecimal(Data[33]);

            System.Decimal? ClearanceQC = null;
            if (Data[34] != null && Data[34].Length != 0)
                ClearanceQC = Convert.ToDecimal(Data[34]);

            System.Decimal? ClearanceFreight = null;
            if (Data[35] != null && Data[35].Length != 0)
                ClearanceFreight = Convert.ToDecimal(Data[35]);

            System.Decimal? ClearanceValue = null;
            if (Data[36] != null && Data[36].Length != 0)
                ClearanceValue = Convert.ToDecimal(Data[36]);

            System.Decimal? Demurrage = null;
            if (Data[37] != null && Data[37].Length != 0)
                Demurrage = Convert.ToDecimal(Data[37]);

            System.Decimal? LandingCost = null;
            if (Data[38] != null && Data[38].Length != 0)
                LandingCost = Convert.ToDecimal(Data[38]);

            System.Decimal? ClearanceFees = null;
            if (Data[39] != null && Data[39].Length != 0)
                ClearanceFees = Convert.ToDecimal(Data[39]);

            System.Decimal? VerificationFees = null;
            if (Data[40] != null && Data[40].Length != 0)
                VerificationFees = Convert.ToDecimal(Data[40]);

            System.Decimal? BankFees = null;
            if (Data[41] != null && Data[41].Length != 0)
                BankFees = Convert.ToDecimal(Data[41]);

            System.Decimal? LocalShipping = null;
            if (Data[42] != null && Data[42].Length != 0)
                LocalShipping = Convert.ToDecimal(Data[42]);

            System.Decimal? Expenses = null;
            if (Data[43] != null && Data[43].Length != 0)
                Expenses = Convert.ToDecimal(Data[43]);

            System.Decimal? OtherValues = null;
            if (Data[44] != null && Data[44].Length != 0)
                OtherValues = Convert.ToDecimal(Data[44]);

            System.String Notes = null;
            if (Data[45] != null && Data[45].Length != 0)
                Notes = Data[45];
            
            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Transaction-Extra-Costs";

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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Extra_Costs transactions = new iCore.Wrm.iWrm_Transaction_Extra_Costs(Hallmark);


            try
            {

                #region iWrm_Transaction_Extra_Costs_Sp_Ins
                transactions.iWrm_Transaction_Extra_Costs_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                    WarehouseQID,
                    TransactionQID,
                    TrDate,
                    Method,
                    ShippingCurrencyQID,
                    ShippingValue,
                    ShippingExchange, 
                    ShippingExchangeValue,
                    LocalShippingValue, 
                    InsuranceCurrencyQID,
                    InsuranceValue,
                    InsuranceExchange,
                    InsuranceExchangeValue,
                    LocalInsuranceValue,
                    QCCurrencyQID, 
                    QCValue,
                    QCExchange,
                    QCExchangeValue,
                    LocalQCValue,
                    FreightCurrencyQID,
                    FreightValue,
                    FreightExchange,
                    FreightExchangeValue,
                    LocalFreightValue,
                    LocalTradeValue,
                    Value,
                    CurrencyQID,
                    Exchange,
                    ExchangeValue,
                    LocalValue,
                    TransactionValue,
                    ClearanceCurrencyQID,
                    ClearanceShipping,
                    ClearanceInsurance,
                    ClearanceQC,
                    ClearanceFreight,
                    ClearanceValue,
                    Demurrage,
                    LandingCost,
                    ClearanceFees,
                    VerificationFees,
                    BankFees,
                    LocalShipping,
                    Expenses,
                    OtherValues,
                    Notes,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                if (iMessage == null)
                    iMessageText = "Number of effected rows is " + transactions.Rows.Count.ToString();
                else
                {
                    result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"\n}";

                    return result;

                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransaction_Extra_Costs(WarehouseQID, TransactionQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Extra_Costs_Sp_Reevaluate(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Boolean? DistTotalCustom = null;
            if (Data[2].Length != 0)
                DistTotalCustom = Convert.ToBoolean(Data[2]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Transaction-Extra-Costs";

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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Extra_Costs transactions = new iCore.Wrm.iWrm_Transaction_Extra_Costs(Hallmark);

            #region Reevaluate
            try
            {

                #region iWrm_Transaction_Extra_Costs_Sp_Reevaluate
                transactions.iWrm_Transaction_Extra_Costs_Sp_Reevaluate(
                   iSession,
                   iLang,
                   ref iProcess,
                    WarehouseQID,
                    iQID,
                    DistTotalCustom,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                //if (iMessage == null)
                //    //iMessageText = "Number of effected rows is " + transactions.Rows.Count.ToString();
                //else
                //{
                //    result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"\n}";

                //    return result;

                //}
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transactions.Columns)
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

                    if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    if (dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("Value"))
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


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransaction_Extra_Costs(WarehouseQID, iQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Extra_Costs_Sp_Upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? WarehouseQIDOld = null;
            if (Data[1].Length != 0)
                WarehouseQIDOld = new Guid(Data[1]);

            System.Guid? TransactionQID = null;
            if (Data[2].Length != 0)
                TransactionQID = new Guid(Data[2]);

            System.Guid? TransactionQIDOLD = null;
            if (Data[3].Length != 0)
                TransactionQIDOLD = new Guid(Data[3]);

            System.DateTime? TrDate = null;
            if (Data[4] != null && Data[4].Length != 0)
                TrDate = Convert.ToDateTime(Data[4]);

            System.String Method = null;
            if (Data[5] != null && Data[5].Length != 0)
                Method = Data[5];           

            System.Guid? ShippingCurrencyQID = null;
            if (Data[6].Length != 0)
                ShippingCurrencyQID = new Guid(Data[6]);

            System.Decimal? ShippingValue = null;
            if (Data[7] != null && Data[7].Length != 0)
                ShippingValue = Convert.ToDecimal(Data[7]);

            System.Byte? ShippingExchange = null;
            if (Data[8] != null && Data[8].Length != 0)
                ShippingExchange = Convert.ToByte(Data[8]);

            System.Decimal? ShippingExchangeValue = null;
            if (Data[9] != null && Data[9].Length != 0)
                ShippingExchangeValue = Convert.ToDecimal(Data[9]);

            System.Decimal? LocalShippingValue = null;
            if (Data[10] != null && Data[10].Length != 0)
                LocalShippingValue = Convert.ToDecimal(Data[10]);

            System.Guid? InsuranceCurrencyQID = null;
            if (Data[11].Length != 0)
                InsuranceCurrencyQID = new Guid(Data[11]);

            System.Decimal? InsuranceValue = null;
            if (Data[12] != null && Data[12].Length != 0)
                InsuranceValue = Convert.ToDecimal(Data[12]);

            System.Byte? InsuranceExchange = null;
            if (Data[13] != null && Data[13].Length != 0)
                InsuranceExchange = Convert.ToByte(Data[13]);

            System.Decimal? InsuranceExchangeValue = null;
            if (Data[14] != null && Data[14].Length != 0)
                InsuranceExchangeValue = Convert.ToDecimal(Data[14]);

            System.Decimal? LocalInsuranceValue = null;
            if (Data[15] != null && Data[15].Length != 0)
                LocalInsuranceValue = Convert.ToDecimal(Data[15]);

            System.Guid? QCCurrencyQID = null;
            if (Data[16].Length != 0)
                QCCurrencyQID = new Guid(Data[16]);

            System.Decimal? QCValue = null;
            if (Data[17] != null && Data[17].Length != 0)
                QCValue = Convert.ToDecimal(Data[17]);

            System.Byte? QCExchange = null;
            if (Data[18] != null && Data[18].Length != 0)
                QCExchange = Convert.ToByte(Data[18]);

            System.Decimal? QCExchangeValue = null;
            if (Data[19] != null && Data[19].Length != 0)
                QCExchangeValue = Convert.ToDecimal(Data[19]);

            System.Decimal? LocalQCValue = null;
            if (Data[20] != null && Data[20].Length != 0)
                LocalQCValue = Convert.ToDecimal(Data[20]);

            System.Guid? FreightCurrencyQID = null;
            if (Data[21].Length != 0)
                FreightCurrencyQID = new Guid(Data[21]);

            System.Decimal? FreightValue = null;
            if (Data[22] != null && Data[22].Length != 0)
                FreightValue = Convert.ToDecimal(Data[22]);

            System.Byte? FreightExchange = null;
            if (Data[23] != null && Data[23].Length != 0)
                FreightExchange = Convert.ToByte(Data[23]);

            System.Decimal? FreightExchangeValue = null;
            if (Data[24] != null && Data[24].Length != 0)
                FreightExchangeValue = Convert.ToDecimal(Data[24]);

            System.Decimal? LocalFreightValue = null;
            if (Data[25] != null && Data[25].Length != 0)
                LocalFreightValue = Convert.ToDecimal(Data[25]);

            System.Decimal? LocalTradeValue = null;
            if (Data[26] != null && Data[26].Length != 0)
                LocalTradeValue = Convert.ToDecimal(Data[26]);

            System.Decimal? Value = null;
            if (Data[27] != null && Data[27].Length != 0)
                Value = Convert.ToDecimal(Data[27]);

            System.Decimal? VendorValue = null;
            if (Data[28] != null && Data[28].Length != 0)
                VendorValue = Convert.ToDecimal(Data[28]);

            System.Decimal? CustomeValue = null;
            if (Data[29] != null && Data[29].Length != 0)
                CustomeValue = Convert.ToDecimal(Data[29]);

            System.Guid? CurrencyQID = null;
            if (Data[30] != null && Data[30].Length != 0)
                CurrencyQID = new Guid(Data[30]);

            System.Byte? Exchange = null;
            if (Data[31] != null && Data[31].Length != 0)
                Exchange = Convert.ToByte(Data[31]);

            System.Decimal? ExchangeValue = null;
            if (Data[32] != null && Data[32].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[32]);
            
            System.Decimal? ExchangeCustome = null;
            if (Data[33] != null && Data[33].Length != 0)
                ExchangeCustome = Convert.ToDecimal(Data[33]);
            
            System.Decimal? LocalValue = null;
            if (Data[34] != null && Data[34].Length != 0)
                LocalValue = Convert.ToDecimal(Data[34]);

            System.Decimal? TransactionValue = null;
            if (Data[35] != null && Data[35].Length != 0)
                TransactionValue = Convert.ToDecimal(Data[35]);

            System.Guid? ClearanceCurrencyQID = null;
            if (Data[36] != null && Data[36].Length != 0)
                ClearanceCurrencyQID = new Guid(Data[36]);

            System.Decimal? ClearanceShipping = null;
            if (Data[37] != null && Data[37].Length != 0)
                ClearanceShipping = Convert.ToDecimal(Data[37]);

            System.Decimal? ClearanceInsurance = null;
            if (Data[38] != null && Data[38].Length != 0)
                ClearanceInsurance = Convert.ToDecimal(Data[38]);

            System.Decimal? ClearanceQC = null;
            if (Data[39] != null && Data[39].Length != 0)
                ClearanceQC = Convert.ToDecimal(Data[39]);

            System.Decimal? ClearanceFreight = null;
            if (Data[40] != null && Data[40].Length != 0)
                ClearanceFreight = Convert.ToDecimal(Data[40]);

            System.Decimal? ClearanceValue = null;
            if (Data[41] != null && Data[41].Length != 0)
                ClearanceValue = Convert.ToDecimal(Data[41]);

            System.Decimal? Demurrage = null;
            if (Data[42] != null && Data[42].Length != 0)
                Demurrage = Convert.ToDecimal(Data[42]);

            System.Decimal? LandingCost = null;
            if (Data[43] != null && Data[43].Length != 0)
                LandingCost = Convert.ToDecimal(Data[43]);

            System.Decimal? ClearanceFees = null;
            if (Data[44] != null && Data[44].Length != 0)
                ClearanceFees = Convert.ToDecimal(Data[44]);

            System.Decimal? VerificationFees = null;
            if (Data[45] != null && Data[45].Length != 0)
                VerificationFees = Convert.ToDecimal(Data[45]);

            System.Decimal? BankFees = null;
            if (Data[46] != null && Data[46].Length != 0)
                BankFees = Convert.ToDecimal(Data[46]);

            System.Decimal? LocalShipping = null;
            if (Data[47] != null && Data[47].Length != 0)
                LocalShipping = Convert.ToDecimal(Data[47]);

            System.Decimal? Expenses = null;
            if (Data[48] != null && Data[48].Length != 0)
                Expenses = Convert.ToDecimal(Data[48]);

            System.Decimal? OtherValues = null;
            if (Data[49] != null && Data[49].Length != 0)
                OtherValues = Convert.ToDecimal(Data[49]);

            System.String Notes = null;
            if (Data[50] != null && Data[50].Length != 0)
                Notes = Data[50];

            System.Decimal? TaxVAT = null;
            if (Data[51] != null && Data[51].Length != 0)
                TaxVAT = Convert.ToDecimal(Data[51]);

            System.Decimal? TaxWithHolding = null;
            if (Data[52] != null && Data[52].Length != 0)
                TaxWithHolding = Convert.ToDecimal(Data[52]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Transaction-Extra-Costs";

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

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Extra_Costs transactions = new iCore.Wrm.iWrm_Transaction_Extra_Costs(Hallmark);


            try
            {
                #region iWrm_Transaction_Extra_Costs_Sp_Upd
                transactions.iWrm_Transaction_Extra_Costs_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   WarehouseQIDOld,
                    TransactionQID,
                    TransactionQIDOLD,
                    TrDate,
                    Method,
                    ShippingCurrencyQID,
                    ShippingValue,
                    ShippingExchange,
                    ShippingExchangeValue,
                    LocalShippingValue,
                    InsuranceCurrencyQID,
                    InsuranceValue,
                    InsuranceExchange,
                    InsuranceExchangeValue,
                    LocalInsuranceValue,
                    QCCurrencyQID,
                    QCValue,
                    QCExchange,
                    QCExchangeValue,
                    LocalQCValue,
                    FreightCurrencyQID,
                    FreightValue,
                    FreightExchange,
                    FreightExchangeValue,
                    LocalFreightValue,
                    LocalTradeValue,
                    Value,  
                    VendorValue,
                    CustomeValue,
                    CurrencyQID,
                    Exchange,
                    ExchangeValue,
                    ExchangeCustome,
                    LocalValue,
                    TransactionValue,
                    ClearanceCurrencyQID,
                    ClearanceShipping,
                    ClearanceInsurance,
                    ClearanceQC,
                    ClearanceFreight,
                    ClearanceValue,
                    Demurrage,
                    LandingCost,
                    ClearanceFees,
                    VerificationFees,
                    BankFees,
                    LocalShipping,
                    Expenses,
                    OtherValues,
                   Notes,
                   TaxVAT,
                   TaxWithHolding,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + transactions.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransaction_Extra_Costs(WarehouseQID, TransactionQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Extra_Costs_Sp_Del(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[3]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Extra_Costs transactions = new iCore.Wrm.iWrm_Transaction_Extra_Costs(Hallmark);


            try
            {
                transactions.iWrm_Transaction_Extra_Costs_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 WarehouseQID,
                                 TransactionQID,
                                 iUser,
                                 ref iMessage,
                                 ref iMessageText,
                                 iDeleteRelatedData,
                                 iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            //iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iWrm].[Transaction_Extra_Costs]", WarehouseQID, TransactionQID, null, null, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }
       
        string GetTransaction_Extra_Costs(System.Guid? WarehouseQID, System.Guid? TransactionQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? ShippingCurrencyQID = null;
            System.Guid? InsuranceCurrencyQID = null;
            System.Guid? QCCurrencyQID = null;
            System.Guid? FreightCurrencyQID = null;
            System.Guid? CurrencyQID = null;           
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Extra_Costs transactions = new iCore.Wrm.iWrm_Transaction_Extra_Costs(Hallmark);
            #region GetTransaction_Extra_Costs
            transactions.iWrm_Transaction_Extra_Costs_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
             TransactionQID, 
             ShippingCurrencyQID,
             InsuranceCurrencyQID,
             QCCurrencyQID,
             FreightCurrencyQID,
             CurrencyQID,            
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transactions.Columns)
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
                    if (
                        dc.ColumnName.Contains("ShippingValue") ||
                        dc.ColumnName.Contains("ShippingExchangeValue") ||
                        dc.ColumnName.Contains("LocalShippingValue") ||
                        dc.ColumnName.Contains("InsuranceValue") ||
                        dc.ColumnName.Contains("InsuranceExchangeValue") ||
                        dc.ColumnName.Contains("LocalInsuranceValue") ||
                        dc.ColumnName.Contains("QCValue") ||
                        dc.ColumnName.Contains("QCExchangeValue") ||
                        dc.ColumnName.Contains("LocalQCValue") ||
                        dc.ColumnName.Contains("FreightValue") ||
                        dc.ColumnName.Contains("FreightExchangeValue") ||
                        dc.ColumnName.Contains("LocalFreightValue") ||
                        dc.ColumnName.Contains("LocalTradeValue") ||
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("VendorValue") ||
                        dc.ColumnName.Contains("CustomeValue") ||
                        dc.ColumnName.Contains("ForeignValue") ||
                        dc.ColumnName.Contains("ExchangeValue") ||
                        dc.ColumnName.Contains("ExchangeCustome") ||
                        dc.ColumnName.Contains("LocalValue") ||
                        dc.ColumnName.Contains("TransactionValue") ||
                        dc.ColumnName.Contains("ClearanceShipping") ||
                        dc.ColumnName.Contains("ClearanceInsurance") ||
                        dc.ColumnName.Contains("ClearanceQC") ||
                        dc.ColumnName.Contains("ClearanceFreight") ||
                        dc.ColumnName.Contains("ClearanceValue") ||
                        dc.ColumnName.Contains("Demurrage") ||
                        dc.ColumnName.Contains("LandingCost") ||
                        dc.ColumnName.Contains("ClearanceFees") ||
                        dc.ColumnName.Contains("VerificationFees") ||
                        dc.ColumnName.Contains("BankFees") ||
                        dc.ColumnName.Contains("LocalShipping") ||
                        dc.ColumnName.Contains("Expenses") ||
                        dc.ColumnName.Contains("OtherValues") ||
                        dc.ColumnName.Contains("TaxVAT") ||
                        dc.ColumnName.Contains("TaxWithHolding"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        Dec = 2;
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "WarehouseQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "Date": result = true; break;
                case "Method": result = true; break;
                case "ShippingCurrencyQID": result = true; break;
                case "ShippingValue": result = true; break;
                case "ShippingExchange": result = true; break;
                case "ShippingExchangeValue": result = true; break;
                case "LocalShippingValue": result = true; break;
                case "InsuranceCurrencyQID": result = true; break;
                case "InsuranceValue": result = true; break;
                case "InsuranceExchange": result = true; break;
                case "InsuranceExchangeValue": result = true; break;
                case "LocalInsuranceValue": result = true; break;
                case "QCCurrencyQID": result = true; break;
                case "QCValue": result = true; break;
                case "QCExchange": result = true; break;
                case "QCExchangeValue": result = true; break;
                case "LocalQCValue": result = true; break;
                case "FreightCurrencyQID": result = true; break;
                case "FreightValue": result = true; break;
                case "FreightExchange": result = true; break;
                case "FreightExchangeValue": result = true; break;
                case "LocalFreightValue": result = true; break;
                case "LocalTradeValue": result = true; break;
                case "Value": result = true; break;
                case "VendorValue": result = true; break;
                case "CustomeValue": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "ExchangeCustome": result = true; break;
                case "LocalValue": result = true; break;
                case "TransactionValue": result = true; break;
                case "ClearanceCurrencyQID": result = true; break;
                case "ClearanceShipping": result = true; break;
                case "ClearanceInsurance": result = true; break;
                case "ClearanceQC": result = true; break;
                case "ClearanceFreight": result = true; break;
                case "ClearanceValue": result = true; break;
                case "Demurrage": result = true; break;
                case "LandingCost": result = true; break;
                case "ClearanceFees": result = true; break;
                case "VerificationFees": result = true; break;
                case "BankFees": result = true; break;
                case "LocalShipping": result = true; break;
                case "Expenses": result = true; break;
                case "OtherValues": result = true; break;
                case "Notes": result = true; break;
                case "TaxVAT": result = true; break;
                case "TaxWithHolding": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "TransactionQID_Description": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "ShippingCurrencyQID_Name": result = true; break;                
                case "InsuranceCurrencyQID_Name": result = true; break;                
                case "FreightCurrencyQID_Name": result = true; break;                
                case "QCCurrencyQID_Name": result = true; break;                
                              
               

                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

       
    }
}
