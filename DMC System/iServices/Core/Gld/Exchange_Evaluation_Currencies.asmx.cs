using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using DMC_System.iServices.Accounts;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Account_Exchange_Evaluation
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Exchange_Evaluation_Currencies : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Exchange_Evaluation_Currencies()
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
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ExchangeQID = null;
            if (Data[1].Length != 0)
                ExchangeQID = new Guid(Data[1]);

            System.Int16? DetailID = null;
            if (Data[2].Length != 0)
                DetailID = Convert.ToInt16(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? AccountantQID = null;
            if (Data[5].Length != 0)
                AccountantQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AccountQID = null;
            if (Data[7].Length != 0)
                AccountQID = new Guid(Data[7]);

            System.Guid? AnalyticalQID = null;
            if (Data[8].Length != 0)
                AnalyticalQID = new Guid(Data[8]);

            System.Guid? AUnitQID = null;
            if (Data[9].Length != 0)
                AUnitQID = new Guid(Data[9]);

            System.Guid? BankAccountQID = null;
            if (Data[10].Length != 0)
                BankAccountQID = new Guid(Data[10]);


            System.Guid? iAccountQID = null;
            if (Data[11].Length != 0)
                iAccountQID = new Guid(Data[11]);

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

            iCore.Gld.iGld_Exchange_Evaluation_Currencies Exchange_Evaluation_Currencies = new iCore.Gld.iGld_Exchange_Evaluation_Currencies(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Exchange_Evaluation_Currencies.GetOrigin(
                            ChartQID,
                    ExchangeQID,
                    DetailID,
                    YearQID,
                    PeriodQID,
                    AccountantQID,
                    CurrencyQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
                    BankAccountQID,
                    iAccountQID);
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

        bool Accept(string name)
        {
            bool resultExchange_Evaluation_Currencies = false;
            switch (name)
            {
                case "ChartQID": resultExchange_Evaluation_Currencies = true; break;
                case "iQID": resultExchange_Evaluation_Currencies = true; break;
                case "iUID": resultExchange_Evaluation_Currencies = true; break;
                case "Name": resultExchange_Evaluation_Currencies = true; break;
                case "Description": resultExchange_Evaluation_Currencies = true; break;
                case "IsActive": resultExchange_Evaluation_Currencies = true; break;
                case "Levels": resultExchange_Evaluation_Currencies = true; break;
                case "Settings": resultExchange_Evaluation_Currencies = true; break;
                case "Validator": resultExchange_Evaluation_Currencies = true; break;
                case "GenerateUID": resultExchange_Evaluation_Currencies = true; break;
                case "iAccountQID": resultExchange_Evaluation_Currencies = true; break;
                case "iEntry": resultExchange_Evaluation_Currencies = true; break;
                case "iEntryTime": resultExchange_Evaluation_Currencies = true; break;
                case "iEntrySystem": resultExchange_Evaluation_Currencies = true; break;
                case "iEntryDevice": resultExchange_Evaluation_Currencies = true; break;
                case "iModify": resultExchange_Evaluation_Currencies = true; break;
                case "iModifyTime": resultExchange_Evaluation_Currencies = true; break;
                case "iModifySystem": resultExchange_Evaluation_Currencies = true; break;
                case "iModifyDevice": resultExchange_Evaluation_Currencies = true; break;
                case "iLangiUID": resultExchange_Evaluation_Currencies = true; break;
                case "iLangName": resultExchange_Evaluation_Currencies = true; break;
                case "iLangDescription": resultExchange_Evaluation_Currencies = true; break;
                case "iLangSettings": resultExchange_Evaluation_Currencies = true; break;
                case "iLangValidator": resultExchange_Evaluation_Currencies = true; break;
                case "ChartQID_Name": resultExchange_Evaluation_Currencies = true; break;
                case "iLangChartQID_Name": resultExchange_Evaluation_Currencies = true; break;
                case "iAccountQID_Name": resultExchange_Evaluation_Currencies = true; break;
                case "iLangiAccountQID_Name": resultExchange_Evaluation_Currencies = true; break;
                default: resultExchange_Evaluation_Currencies = false; break;
            }
            return resultExchange_Evaluation_Currencies;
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
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ExchangeQID = null;
            if (Data[1].Length != 0)
                ExchangeQID = new Guid(Data[1]);

            System.Int16? DetailID = null;
            if (Data[2].Length != 0)
                DetailID = Convert.ToInt16(Data[2]);
            
            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);
            
            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);
            
            System.Guid? AccountantQID = null;
            if (Data[5].Length != 0)
                AccountantQID = new Guid(Data[5]);
            
            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);
            
            System.Guid? AccountQID = null;
            if (Data[7].Length != 0)
                AccountQID = new Guid(Data[7]);
                        
            System.Guid? AnalyticalQID = null;
            if (Data[8].Length != 0)
                AnalyticalQID = new Guid(Data[8]);
                        
            System.Guid? AUnitQID = null;
            if (Data[9].Length != 0)
                AUnitQID = new Guid(Data[9]);
                        
            System.Guid? BankAccountQID = null;
            if (Data[10].Length != 0)
                BankAccountQID = new Guid(Data[10]);
                        

            System.Guid? iAccountQID = null;
            if (Data[11].Length != 0)
                iAccountQID = new Guid(Data[11]);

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

            iCore.Gld.iGld_Exchange_Evaluation_Currencies Exchange_Evaluation_Currencies = new iCore.Gld.iGld_Exchange_Evaluation_Currencies(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Exchange_Evaluation_Currencies.GetView(
                    ChartQID,
                    ExchangeQID,
                    DetailID,
                    YearQID,
                    PeriodQID,
                    AccountantQID,
                    CurrencyQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
                    BankAccountQID,
                    iAccountQID);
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
        public string iGld_Exchange_Evaluation_Currencies_Qry(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);


            System.Guid? YearQID = null;
            if (Data[2].Length != 0)
                YearQID = new Guid(Data[2]);



            System.Guid? ExchangeQID = null;
            if (Data[3].Length != 0)
                ExchangeQID = new Guid(Data[3]);


            System.Int16? DetailID = null;
            if (Data[4].Length != 0)
                DetailID = Convert.ToInt16(Data[4]);

            System.Guid? PeriodQID = null;
            if (Data[5].Length != 0)
                PeriodQID = new Guid(Data[5]);

            System.Guid? AccountantQID = null;
            if (Data[6].Length != 0)
                AccountantQID = new Guid(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Guid? AccountQID = null;
            if (Data[8].Length != 0)
                AccountQID = new Guid(Data[8]);

            System.Guid? AnalyticalQID = null;
            if (Data[9].Length != 0)
                AnalyticalQID = new Guid(Data[9]);

            System.Guid? AUnitQID = null;
            if (Data[10].Length != 0)
                AUnitQID = new Guid(Data[10]);

            System.Guid? BankAccountQID = null;
            if (Data[11].Length != 0)
                BankAccountQID = new Guid(Data[11]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[12].Length != 0)
                Top = Data[12];

            System.String Where = null;
            if (Data[13].Length != 0)
                Where = Data[13];


            System.String Keyword = null;
            if (Data[14].Length != 0)
                Keyword = Data[14];


            System.String Order = null;
            if (Data[15].Length != 0)
                Order = Data[15];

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

            iCore.Gld.iGld_Exchange_Evaluation_Currencies Exchange_Evaluation_Currencies = new iCore.Gld.iGld_Exchange_Evaluation_Currencies(Hallmark);

            try
            {
                Exchange_Evaluation_Currencies.iGld_Exchange_Evaluation_Currencies_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ExchangeQID,
             DetailID,
             
             YearQID,
             PeriodQID,
             AccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in Exchange_Evaluation_Currencies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Exchange_Evaluation_Currencies.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            #region TotalRecordsNo
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Exchange_Evaluation_Currencies.iGld_Exchange_Evaluation_Currencies_Sp_Qry_Count
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
             ExchangeQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Where,
            Keyword,
            ref ResultOfRecords);
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\"TotalRecordsNo\":";
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Exchange_Evaluation_Currencies_Sp_Ins(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);





            System.Guid? ExchangeQID = null;
            if (Data[1].Length != 0)
                ExchangeQID = new Guid(Data[1]);


            System.Int16? DetailID = null;
            if (Data[2].Length != 0)
                DetailID = Convert.ToInt16(Data[2]);

            System.String iUID = null;
            if (Data[3].Length != 0)
                iUID = Data[3];

            System.Guid? YearQID = null;
            if (Data[4].Length != 0)
                YearQID = new Guid(Data[4]);


            System.Guid? PeriodQID = null;
            if (Data[5].Length != 0)
                PeriodQID = new Guid(Data[5]);

            System.DateTime? Date = null;
            if (Data[6].Length != 0)
                Date = Convert.ToDateTime(Data[6]);

            System.String Description = null;
            if (Data[7].Length != 0)
                Description = Data[7];

            System.Guid? ExchangeAccountQID = null;
            if (Data[8].Length != 0)
                ExchangeAccountQID = new Guid(Data[8]); 

            System.Guid? OriginEntryQID = null;
            if (Data[9].Length != 0)
                OriginEntryQID = new Guid(Data[9]);


            System.Int16? OriginDetailID = null;
            if (Data[10].Length != 0)
                OriginDetailID = Convert.ToInt16(Data[10]);

            System.Guid? AccountantQID = null;
            if (Data[11].Length != 0)
                AccountantQID = new Guid(Data[11]);

            System.Boolean? IsConfirmed = null;
            if (Data[12].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[12]);


            System.Guid? CurrencyQID = null;
            if (Data[13].Length != 0)
                CurrencyQID = new Guid(Data[13]);



            System.Byte? Exchange = null;
            if (Data[14].Length != 0)
                Exchange = Convert.ToByte(Data[14]);

            System.Decimal? ExchangeValue = null;
            if (Data[15].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[15]);

            System.Guid? AccountQID = null;
            if (Data[16].Length != 0)
                AccountQID = new Guid(Data[16]);

            System.Guid? AnalyticalQID = null;
            if (Data[17].Length != 0)
                AnalyticalQID = new Guid(Data[17]);

            System.Guid? AUnitQID = null;
            if (Data[18].Length != 0)
                AUnitQID = new Guid(Data[18]);

            System.Guid? BankAccountQID = null;
            if (Data[19].Length != 0)
                BankAccountQID = new Guid(Data[19]);

            System.Guid? NewEntryQID = null;
            if (Data[20].Length != 0)
                NewEntryQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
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

            iCore.Gld.iGld_Exchange_Evaluation_Currencies Exchange_Evaluation_Currencies = new iCore.Gld.iGld_Exchange_Evaluation_Currencies(Hallmark);

            try
            {
                #region iGld_Exchange_Evaluation_Currencies_Sp_Qry  
                Exchange_Evaluation_Currencies.iGld_Exchange_Evaluation_Currencies_Sp_Ins(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChartQID,
                                                    ExchangeQID,
                                                    DetailID,
                                                    iUID,
                                                    YearQID,
                                                    PeriodQID,
                                                    Date,
                                                    Description,
                                                    ExchangeAccountQID,
                                                    OriginEntryQID,
                                                    OriginDetailID,
                                                    AccountantQID,
                                                    IsConfirmed,
                                                    CurrencyQID,
                                                    Exchange,
                                                    ExchangeValue,
                                                    AccountQID,
                                                    AnalyticalQID,
                                                    AUnitQID,
                                                    BankAccountQID,
                                                    NewEntryQID,

                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_Gld_Att_Exchange_Evaluation_Currencies_Qry(ChartQID,ExchangeQID ,DetailID,YearQID,PeriodQID,AccountantQID,CurrencyQID,AccountQID,AnalyticalQID,AUnitQID,BankAccountQID);
            result += "\n}";
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Exchange_Evaluation_Currencies_Sp_Upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);





            System.Guid? ExchangeQID = null;
            if (Data[1].Length != 0)
                ExchangeQID = new Guid(Data[1]);


            System.Int16? DetailID = null;
            if (Data[2].Length != 0)
                DetailID = Convert.ToInt16(Data[2]);

            System.String iUID = null;
            if (Data[3].Length != 0)
                iUID = Data[3];

            System.Guid? YearQID = null;
            if (Data[4].Length != 0)
                YearQID = new Guid(Data[4]);


            System.Guid? PeriodQID = null;
            if (Data[5].Length != 0)
                PeriodQID = new Guid(Data[5]);

            System.DateTime? Date = null;
            if (Data[6].Length != 0)
                Date = Convert.ToDateTime(Data[6]);

            System.String Description = null;
            if (Data[7].Length != 0)
                Description = Data[7];

            System.Guid? ExchangeAccountQID = null;
            if (Data[8].Length != 0)
                ExchangeAccountQID = new Guid(Data[8]);

            System.Guid? OriginEntryQID = null;
            if (Data[9].Length != 0)
                OriginEntryQID = new Guid(Data[9]);


            System.Int16? OriginDetailID = null;
            if (Data[10].Length != 0)
                OriginDetailID = Convert.ToInt16(Data[10]);

            System.Guid? AccountantQID = null;
            if (Data[11].Length != 0)
                AccountantQID = new Guid(Data[11]);

            System.Boolean? IsConfirmed = null;
            if (Data[12].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[12]);


            System.Guid? CurrencyQID = null;
            if (Data[13].Length != 0)
                CurrencyQID = new Guid(Data[13]);



            System.Byte? Exchange = null;
            if (Data[14].Length != 0)
                Exchange = Convert.ToByte(Data[14]);

            System.Decimal? ExchangeValue = null;
            if (Data[15].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[15]);

            System.Guid? AccountQID = null;
            if (Data[16].Length != 0)
                AccountQID = new Guid(Data[16]);

            System.Guid? AnalyticalQID = null;
            if (Data[17].Length != 0)
                AnalyticalQID = new Guid(Data[17]);

            System.Guid? AUnitQID = null;
            if (Data[18].Length != 0)
                AUnitQID = new Guid(Data[18]);

            System.Guid? BankAccountQID = null;
            if (Data[19].Length != 0)
                BankAccountQID = new Guid(Data[19]);

            System.Guid? NewEntryQID = null;
            if (Data[20].Length != 0)
                NewEntryQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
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

            iCore.Gld.iGld_Exchange_Evaluation_Currencies Exchange_Evaluation_Currencies = new iCore.Gld.iGld_Exchange_Evaluation_Currencies(Hallmark);

            try
            {
                #region iGld_Sp_Upd  
                Exchange_Evaluation_Currencies.iGld_Exchange_Evaluation_Currencies_Sp_Upd(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChartQID,
                                                    ChartQID,
                                                    ExchangeQID,
                                                    ExchangeQID,
                                                    DetailID,
                                                    DetailID,
                                                    iUID,
                                                    YearQID,
                                                    PeriodQID,
                                                    Date,
                                                    Description,
                                                    ExchangeAccountQID,
                                                    OriginEntryQID,
                                                    OriginDetailID,
                                                    AccountantQID,
                                                    IsConfirmed,
                                                    CurrencyQID,
                                                    Exchange,
                                                    ExchangeValue,
                                                    AccountQID,
                                                    AnalyticalQID,
                                                    AUnitQID,
                                                    BankAccountQID,
                                                    NewEntryQID,

                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_Gld_Att_Exchange_Evaluation_Currencies_Qry(ChartQID, ExchangeQID,DetailID, YearQID, PeriodQID, AccountantQID, CurrencyQID, AccountQID, AnalyticalQID, AUnitQID, BankAccountQID);
            result += "\n}";
            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Exchange_Evaluation_Currencies_Sp_Del(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ExchangeQID = null;
            if (Data[1].Length != 0)
                ExchangeQID = new Guid(Data[1]);

            System.Int16? DetailID = null;
            if (Data[2].Length != 0)
                DetailID = Convert.ToInt16(Data[2]);


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;
            System.Int32? iReference = null;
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
            #endregion

            iCore.Gld.iGld_Exchange_Evaluation_Currencies Exchange_Evaluation_Currencies = new iCore.Gld.iGld_Exchange_Evaluation_Currencies(Hallmark);

            try
            {
                #region iGld_Sp_Upd  
                Exchange_Evaluation_Currencies.iGld_Exchange_Evaluation_Currencies_Sp_Del(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChartQID,
                                                    ExchangeQID,
                                                    DetailID,

                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    iDeleteRelatedData,
                                                    iReference);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";
            return result;
        }

        string Get_Gld_Att_Exchange_Evaluation_Currencies_Qry(System.Guid? ChartQID, System.Guid? ExchangeQID,System.Int16? DetailID, System.Guid? YearQID, System.Guid? PeriodQID, System.Guid? AccountantQID, System.Guid? CurrencyQID, System.Guid? AccountQID, System.Guid? AnalyticalQID, System.Guid? AUnitQID, System.Guid? BankAccountQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;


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

            iCore.Gld.iGld_Exchange_Evaluation_Currencies Exchange_Evaluation_Currencies = new iCore.Gld.iGld_Exchange_Evaluation_Currencies(Hallmark);


            try
            {
                Exchange_Evaluation_Currencies.iGld_Exchange_Evaluation_Currencies_Sp_Qry(
          ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ExchangeQID,
             DetailID,

             YearQID,
             PeriodQID,
             AccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Exchange_Evaluation_Currencies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Exchange_Evaluation_Currencies.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }



    }
}
