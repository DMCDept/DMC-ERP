using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Data;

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
    public class Trial_Balance_Level : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Trial_Balance_Level()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }



        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "FromDate": result = true; break;
                case "ToDate": result = true; break;
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "IsParent": result = true; break;
                case "AccountImpact": result = true; break;
                case "Level": result = true; break;
                case "AccountQID_Name": result = true; break;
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
                case "ClosingLocalValue": result = true; break;
                case "iAccountQID": result = true; break;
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

        bool Accept_LEVEL(string name)
        {
            bool result = false;
            switch (name)
            {
                case "FromDate": result = true; break;
                case "ToDate": result = true; break;
                case "AccountID": result = true; break;
                case "Account Name": result = true; break;
                case "Level": result = true; break;
                case "Currency": result = true; break;
                case "Debit Opening": result = true; break;
                case "Credit Opening": result = true; break;
                case "OpeningExchange": result = true; break;
                case "Debit Local Opening": result = true; break;
                case "Credit Local Opening": result = true; break;
                case "Debit Value": result = true; break;
                case "AvgDebitExchangeValue": result = true; break;
                case "Debit Local Value": result = true; break;
                case "Credit Value": result = true; break;
                case "AvgCreditExchangeValue": result = true; break;
                case "Credit Local Value": result = true; break;
                case "Debit Closing": result = true; break;
                case "Credit Closing": result = true; break;
                case "Debit Local Closing": result = true; break;
                case "Credit Local Closing": result = true; break;
                case "Company": result = true; break;
                case "Chart": result = true; break;
                case "iAccountQID": result = true; break;
                case "AccountQID": result = true; break;
                case "ChartQID": result = true; break;
            }
            return result;
        }



        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Trial_Balance_level_sp(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);


            System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);



            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.String FromAccountiUID = null;
            if (Data[4].Length != 0)
                FromAccountiUID = Convert.ToString(Data[4]);

            System.String ToAccountiUID = null;
            if (Data[5].Length != 0)
                ToAccountiUID = Convert.ToString(Data[5]);


            System.String Accounts = null;
            if (Data[6].Length != 0)
                Accounts = Convert.ToString(Data[6]);

            System.Boolean? SubNodes = null;
            if (Data[7].Length != 0)
                SubNodes = Convert.ToBoolean(Data[7]);

            System.Boolean? NextNodes = null;
            if (Data[8].Length != 0)
                NextNodes = Convert.ToBoolean(Data[8]);

            System.Byte? FromLevel = null;
            if (Data[9].Length != 0)
                FromLevel = Convert.ToByte(Data[9]);

            System.Byte? ToLevel = null;
            if (Data[10].Length != 0)
                ToLevel = Convert.ToByte(Data[10]);


            System.Boolean? Parent = null;
            if (Data[11].Length != 0)
                Parent = Convert.ToBoolean(Data[11]);


            System.Boolean? Sub = null;
            if (Data[12].Length != 0)
                Sub = Convert.ToBoolean(Data[12]);

            System.Boolean? All = null;
            if (Data[13].Length != 0)
                All = Convert.ToBoolean(Data[13]);

            System.Guid? CurrencyQID = null;
            if (Data[14].Length != 0)
                CurrencyQID = new Guid(Data[14]);


            System.Guid? AnalyticalQID = null;
            if (Data[15].Length != 0)
                AnalyticalQID = new Guid(Data[15]);

            System.Guid? AUnitQID = null;
            if (Data[16].Length != 0)
                AUnitQID = new Guid(Data[16]);

            System.Guid? BankAccountQID = null;
            if (Data[15].Length != 0)
                BankAccountQID = new Guid(Data[15]);

            System.Guid? CustomQID = null;
            if (Data[16].Length != 0)
                CustomQID = new Guid(Data[16]);

            System.Boolean? ShowZeroBalance = null;
            if (Data[17].Length != 0)
                ShowZeroBalance = Convert.ToBoolean(Data[17]);



            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Where = null;
            if (Data[18].Length != 0)
                Where = Data[18];


            System.String Keyword = null;
            if (Data[19].Length != 0)
                Keyword = Data[19];


            System.String Order = null;
            if (Data[20].Length != 0)
                Order = Data[20];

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

            iCore.GLD.iGld_Fiscal_Year_Period_TrialBalance iGld_Fiscal_Year_Period_TrialBalance = new iCore.GLD.iGld_Fiscal_Year_Period_TrialBalance(Hallmark);
            System.Data.DataTable dataTable = new System.Data.DataTable();
            try
            {
                dataTable = iGld_Fiscal_Year_Period_TrialBalance.iGld_Trial_Balance_Level_Sp(
              ref iAffectedRowsNo,
              iSession,
              iLang,
              ref iProcess,
              YearQID,
              PeriodQID,
              ChartQID,
              AccountQID,
              FromAccountiUID,
              ToAccountiUID,
              Accounts,
              SubNodes,
              NextNodes,
              FromLevel,
              ToLevel,
              Parent,
              Sub,
              All,
              CurrencyQID,
              AnalyticalQID,
              AUnitQID,
              BankAccountQID,
              CustomQID,
              ShowZeroBalance,
              iAccountQID,
              iUser,
              ref iMessage,
              ref iMessageText,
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


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept_LEVEL(dc.ColumnName))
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

    }
}
