using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Account_Analytical_Units
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Fiscal_Year_Period_TrialBalance : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Fiscal_Year_Period_TrialBalance()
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[0].Length != 0)
                PeriodQID = new Guid(Data[0]);

            System.Int32? DetailID = null;
            if (Data[0].Length != 0)
                DetailID = Convert.ToInt32(Data[0]);

            System.Guid? AccountQID = null;
            if (Data[0].Length != 0)
                AccountQID = new Guid(Data[0]);

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[1].Length != 0)
                AnalyticalQID = new Guid(Data[1]);

            System.Guid? AUnitQID = null;
            if (Data[2].Length != 0)
                AUnitQID = new Guid(Data[2]);

            System.Guid? BankAccountQID = null;
            if (Data[3].Length != 0)
                BankAccountQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            if (Data[3].Length != 0)
                iAccountQID = new Guid(Data[3]);
           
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

            iCore.GLD.iGld_Fiscal_Year_Period_TrialBalance Fiscal_Year_Period_TrialBalance = new iCore.GLD.iGld_Fiscal_Year_Period_TrialBalance(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Fiscal_Year_Period_TrialBalance.GetOrigin(
                    ChartQID,
                    YearQID,
                    PeriodQID,
                    DetailID,
                    AccountQID,
                    CurrencyQID,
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
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "YearQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "DetailID": result = true; break;
                case "FromDate": result = true; break;
                case "ToDate": result = true; break;
                case "AccountQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitQID": result = true; break;
                case "BankAccountQID": result = true; break;
                case "OpeningImpact": result = true; break;
                case "OpeningValue": result = true; break;
                case "OpeningLocalValue": result = true; break;
                case "OpeningExchange": result = true; break;
                case "OpeningExchangeValue": result = true; break;
                case "DebitValue": result = true; break;
                case "DebitLocalValue": result = true; break;
                case "AvgDebitExchangeValue": result = true; break;
                case "CreditValue": result = true; break;
                case "CreditLocalValue": result = true; break;
                case "AvgCreditExchangeValue": result = true; break;
                case "ClosingImpact": result = true; break;
                case "ClosingValue": result = true; break;
                case "ClosingLocalImpact": result = true; break;
                case "ClosingLocalValue": result = true; break;
                case "IsClosed": result = true; break;
                case "IsActivated": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangOpeningImpact": result = true; break;
                case "iLangClosingImpact": result = true; break;
                case "iLangClosingLocalImpact": result = true; break;
                case "AccountQID_iPath": result = true; break;
                case "AccountQID_iUID": result = true; break;
                case "AccountQID_Name": result = true; break;
                case "iLangAccountQID_Name": result = true; break;
                case "CurrencyQID_iUID": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                case "AnalyticalQID_iUID": result = true; break;
                case "iLangAnalyticalQID_Name": result = true; break;
                case "AUnitQID_iUID": result = true; break;
                case "AUnitQID_Name": result = true; break;
                case "iLangAUnitQID_Name": result = true; break;
                case "BankAccountQID_Description": result = true; break;
                case "iLangBankAccountQID_Description": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "YearQID_Name": result = true; break;
                case "iLangYearQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "ClosingDebit": result = true; break;
                case "ClosingCredit": result = true; break;
                case "OpeningDebit": result = true; break;
                case "OpeningCredit": result = true; break;
                case "LocalClosingDebit": result = true; break;
                case "LocalClosingCredit": result = true; break;
                case "LocalOpeningDebit": result = true; break;
                case "LocalOpeningCredit": result = true; break;

                default: result = false; break;
            }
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
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[0].Length != 0)
                EntryQID = new Guid(Data[0]);

            System.Int32? DetailID = null;
            if (Data[0].Length != 0)
                DetailID = Convert.ToInt32(Data[0]);

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[0].Length != 0)
                PeriodQID = new Guid(Data[0]);

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Int32? SourceDetailID = null;
            if (Data[3].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[3]);

            System.Guid? iAccountQID = null;
            if (Data[4].Length != 0)
                iAccountQID = new Guid(Data[4]);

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            string iMessageText = "";
            //System.Data.DataTable dataTable = null;

            try
            {
                 Entry_Details.GetView(
                    ChartQID,
                    EntryQID,
                    DetailID,
                    YearQID,
                    PeriodQID,
                    AccountQID,
                    CurrencyQID,
                    AnalyticalQID,
                    AUnitQID,
                    SourceDetailID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + Entry_Details.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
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
        public string iGld_Fiscal_Year_Period_TrialBalance_Qry(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[1].Length != 0)
                YearQID = new Guid(Data[1]);


            System.Guid? PeriodQID = null;
            if (Data[2].Length != 0)
                PeriodQID = new Guid(Data[2]);


            System.Int32? DetailID = null;
            if (Data[3].Length != 0)
                DetailID = Convert.ToInt32(Data[3]);


            System.Guid? AccountQID = null;
            if (Data[4].Length != 0)
                AccountQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);


            System.Guid? AnalyticalQID = null;
            if (Data[6].Length != 0)
                AnalyticalQID = new Guid(Data[6]);

            System.Guid? AUnitQID = null;
            if (Data[7].Length != 0)
                AUnitQID = new Guid(Data[7]);

            System.Guid? BankAccountQID = null;
            if (Data[8].Length != 0)
                BankAccountQID = new Guid(Data[8]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[9].Length != 0)
                Top = Data[9];

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];


            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];


            System.String Order = null;
            if (Data[12].Length != 0)
                Order = Data[12];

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

            iCore.GLD.iGld_Fiscal_Year_Period_TrialBalance Fiscal_Year_Period_TrialBalance = new iCore.GLD.iGld_Fiscal_Year_Period_TrialBalance(Hallmark);

            try
            {
                Fiscal_Year_Period_TrialBalance.iGld_Fiscal_Year_Period_TrialBalance_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             YearQID,
             PeriodQID,
             DetailID,
             AccountQID,
             CurrencyQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Fiscal_Year_Period_TrialBalance.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fiscal_Year_Period_TrialBalance.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    string fielddata = formatDataType.GetValue(dr[dc.ColumnName]);
                    row.Add(dc.ColumnName, fielddata);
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
        public string iGld_Entry_Details_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? EntryQID = null;
            if (Data[3].Length != 0)
                EntryQID = new Guid(Data[3]);

            System.Int32? DetailID = null;
            if (Data[3].Length != 0)
                DetailID = Convert.ToInt32(Data[3]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[3].Length != 0)
                PeriodQID = new Guid(Data[3]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Int32? SourceDetailID = null;
            if (Data[3].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];

            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];

            System.Int32? NoOfRecords = null;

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             SourceDetailID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Where,
             Keyword,
             ref NoOfRecords);
                iMessageText = "Number of effected rows is " + NoOfRecords.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";

            return NoOfRecords.ToString();

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Details_Ins(string[] Credential, string[] Data)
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
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[1].Length != 0)
                EntryQID = new Guid(Data[1]);

            System.Int32? DetailID = null;
            if (Data[2].Length != 0)
                DetailID = Convert.ToInt32(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Int32? Sort = null;
            if (Data[5].Length != 0)
                Sort = Convert.ToInt32(Data[5]);

            System.Guid? AccountantQID = null;
            if (Data[6].Length != 0)
                AccountantQID = new Guid(Data[6]);

            System.String Impact = null;
            if (Data[7].Length != 0)
                Impact = Data[7];

            System.Guid? AccountQID = null;
            if (Data[8].Length != 0)
                AccountQID = new Guid(Data[8]);

            System.Decimal? Value = null;
            if (Data[9].Length != 0)
                Value = Convert.ToDecimal(Data[9]);

            System.Decimal? LocalValue = null;
            if (Data[10].Length != 0)
                LocalValue = Convert.ToDecimal(Data[10]);

            System.Decimal? ImpactValue = null;
            if (Data[11].Length != 0)
                ImpactValue = Convert.ToDecimal(Data[11]);

            System.Decimal? ImpactLocalValue = null;
            if (Data[12].Length != 0)
                ImpactLocalValue = Convert.ToDecimal(Data[12]);

            System.Guid? CurrencyQID = null;
            if (Data[13].Length != 0)
                CurrencyQID = new Guid(Data[13]);

            System.Byte? Exchange = null;
            if (Data[14].Length != 0)
                Exchange = Convert.ToByte(Data[14]);

            System.Decimal? ExchangeValue = null;
            if (Data[15].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[15]);

            System.Guid? AnalyticalQID = null;
            if (Data[16].Length != 0)
                AnalyticalQID = new Guid(Data[16]);

            System.Guid? AUnitQID = null;
            if (Data[17].Length != 0)
                AUnitQID = new Guid(Data[17]);

            System.Guid? BankAccountQID = null;
            if (Data[18].Length != 0)
                BankAccountQID = new Guid(Data[18]);

            System.Decimal? Balance = null;
            if (Data[19].Length != 0)
                Balance = Convert.ToDecimal(Data[19]);

            System.String BalanceImpact = null;
            if (Data[20].Length != 0)
                BalanceImpact = Data[20];

            System.Decimal? LocalBalance = null;
            if (Data[21].Length != 0)
                LocalBalance = Convert.ToDecimal(Data[21]);

            System.String LocalBalanceImpact = null;
            if (Data[22].Length != 0)
                LocalBalanceImpact = Data[22];

            System.Decimal? ValuePCT = null;
            if (Data[23].Length != 0)
                ValuePCT = Convert.ToDecimal(Data[23]);

            //System.DateTime? Date = null;
            //if (Data[24].Length != 0)
            //{
            //    string[] dt = (Data[24].Split('/'));
            //    int m = Convert.ToInt32(dt[0]);
            //    int d = Convert.ToInt32(dt[1]);
            //    int y = Convert.ToInt32(dt[2]);
            //    Date = new DateTime(y, m, d);
            //}
            System.DateTime? Date = null;
            if (Data[24].Length != 0)
                Date = Convert.ToDateTime(Data[24]);

            System.String Description = null;
            if (Data[25].Length != 0)
                Description = Data[25];

            System.String SystemDescription = null;
            if (Data[26].Length != 0)
                SystemDescription = Data[26];

            System.Int32? SourceDetailID = null;
            if (Data[27].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[27]);

           


            System.Guid? iAccountQID = null;

            System.String iEntry = null;
            if (Data[28].Length != 0)
                iEntry = Data[28];

            System.DateTime? iEntryTime = null;
            if (Data[29].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[29]);

            System.String iEntrySystem = null;
            if (Data[30].Length != 0)
                iEntrySystem = Data[30];

            System.String iEntryDevice = null;
            if (Data[31].Length != 0)
                iEntryDevice = Data[31];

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             Sort,
             AccountantQID,
             Impact,
             AccountQID,
             Value,
             0,
             0,
             0,
             CurrencyQID,
             0,
             0,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             0,
             BalanceImpact,
             0,
             LocalBalanceImpact,
             ValuePCT,
             Date,
             Description,
             SystemDescription,
             SourceDetailID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Entry_Details.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entry_Details_Qry(ChartQID, EntryQID, DetailID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Details_Upd(string[] Credential, string[] Data)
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

            System.Guid? ChartQIDOld = null;
            if (Data[0].Length != 0)
                ChartQIDOld = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[0].Length != 0)
                EntryQID = new Guid(Data[0]);

            System.Guid? EntryQIDOld = null;
            if (Data[0].Length != 0)
                EntryQIDOld = new Guid(Data[0]);

            System.Int32? DetailID = null;
            if (Data[0].Length != 0)
                DetailID = Convert.ToInt32(Data[0]);

            System.Int32? DetailIDOld = null;
            if (Data[0].Length != 0)
                DetailIDOld = Convert.ToInt32(Data[0]);
            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[0].Length != 0)
                PeriodQID = new Guid(Data[0]);

            System.Int32? Sort = null;
            if (Data[0].Length != 0)
                Sort = Convert.ToInt32(Data[0]);

            System.Guid? AccountantQID = null;
            if (Data[0].Length != 0)
                AccountantQID = new Guid(Data[0]);

            System.String Impact = null;
            if (Data[0].Length != 0)
                Impact = Data[0];

            System.Guid? AccountQID = null;
            if (Data[0].Length != 0)
                AccountQID = new Guid(Data[0]);

            System.Decimal? Value = null;
            if (Data[0].Length != 0)
                Value = Convert.ToDecimal(Data[0]);

            System.Decimal? LocalValue = null;
            if (Data[0].Length != 0)
                LocalValue = Convert.ToDecimal(Data[0]);

            System.Decimal? ImpactValue = null;
            if (Data[0].Length != 0)
                ImpactValue = Convert.ToDecimal(Data[0]);

            System.Decimal? ImpactLocalValue = null;
            if (Data[0].Length != 0)
                ImpactLocalValue = Convert.ToDecimal(Data[0]);

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Byte? Exchange = null;
            if (Data[0].Length != 0)
                Exchange = Convert.ToByte(Data[0]);

            System.Decimal? ExchangeValue = null;
            if (Data[0].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[0].Length != 0)
                AnalyticalQID = new Guid(Data[0]);

            System.Guid? AUnitQID = null;
            if (Data[0].Length != 0)
                AUnitQID = new Guid(Data[0]);

            System.Guid? BankAccountQID = null;
            if (Data[0].Length != 0)
                BankAccountQID = new Guid(Data[0]);

            System.Decimal? Balance = null;
            if (Data[0].Length != 0)
                Balance = Convert.ToDecimal(Data[0]);

            System.String BalanceImpact = null;
            if (Data[0].Length != 0)
                BalanceImpact = Data[0];

            System.Decimal? LocalBalance = null;
            if (Data[0].Length != 0)
                LocalBalance = Convert.ToDecimal(Data[0]);

            System.String LocalBalanceImpact = null;
            if (Data[0].Length != 0)
                LocalBalanceImpact = Data[0];

            System.Decimal? ValuePCT = null;
            if (Data[0].Length != 0)
                ValuePCT = Convert.ToDecimal(Data[0]);

            System.DateTime? Date = null;
            if (Data[0].Length != 0)
                Date = Convert.ToDateTime(Data[0]);

            System.String Description = null;
            if (Data[0].Length != 0)
                Description = Data[0];

            System.String SystemDescription = null;
            if (Data[0].Length != 0)
                SystemDescription = Data[0];

            System.Int32? SourceDetailID = null;
            if (Data[0].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[0]);


            System.Guid? iAccountQID = null;

            System.String iModify = null;
            if (Data[3].Length != 0)
                iModify = Data[3];

            System.DateTime? iModifyTime = null;
            if (Data[3].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[3]);

            System.String iModifySystem = null;
            if (Data[3].Length != 0)
                iModifySystem = Data[3];

            System.String iModifyDevice = null;
            if (Data[3].Length != 0)
                iModifyDevice = Data[3];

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Upd(
                    iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQIDOld,
             EntryQID,
             EntryQIDOld,
             DetailID,
             DetailIDOld,
             YearQID,
             PeriodQID,
             Sort,
             AccountantQID,
             Impact,
             AccountQID,
             Value,
             LocalValue,
             ImpactValue,
             ImpactLocalValue,
             CurrencyQID,
             Exchange,
             ExchangeValue,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             Balance,
             BalanceImpact,
             LocalBalance,
             LocalBalanceImpact,
             ValuePCT,
             Date,
             Description,
             SystemDescription,
             SourceDetailID,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser,
            ref iMessage,
            ref iMessageText); ;
                iMessageText = "Number of effected rows is " + Entry_Details.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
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
        public string iGld_Entry_Details_Del(string[] Credential, string[] Data)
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
            if (Data[3].Length != 0)
                ChartQID = new Guid(Data[3]);

            System.Guid? EntryQID = null;
            if (Data[3].Length != 0)
                EntryQID = new Guid(Data[3]);

            System.Int32? DetailID = null;
            if (Data[3].Length != 0)
                DetailID = Convert.ToInt32(Data[3]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[4].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[4]);

            System.Int32? iReference = null;
            if (Data[5].Length != 0)
                iReference = Convert.ToInt32(Data[5]);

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Del(
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            EntryQID,
            DetailID,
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
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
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


        string Get_iGld_Entry_Details_Qry(System.Guid? ChartQID, System.Guid? EntryQID, System.Int32? DetailID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);


            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            //System.Guid? ChartQID = null;
            //System.Guid? EntryQID = null;
            //System.Int32? DetailID = null;
            System.Guid? YearQID = null;
            System.Guid? PeriodQID = null;
            System.Guid? AccountQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Int32? SourceDetailID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = HttpContext.Current.User.Identity.Name;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            Entry_Details.iGld_Entry_Details_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             SourceDetailID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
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
