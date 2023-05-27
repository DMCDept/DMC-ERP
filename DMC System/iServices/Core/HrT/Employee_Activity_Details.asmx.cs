using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.HrT
{
    /// <summary>
    /// Summary description for Employee_Activity_Details
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Employee_Activity_Details : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Employee_Activity_Details()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrT_Employee_Activity_Details_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.DateTime? actDate = null;
            if (Data[1] != null && Data[1].Length != 0)
                actDate = Convert.ToDateTime(Data[1]);

            System.Byte? SID = null;
            if (Data[2] != null && Data[2].Length != 0)
                SID = Convert.ToByte(Data[2]);

            System.Guid? ShiftQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                ShiftQID = new Guid(Data[3]);

            System.Guid? ActivityQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[5] != null && Data[5].Length != 0)
                Top = Data[5];

            System.String Where = null;
            if (Data[6] != null && Data[6].Length != 0)
                Where = Data[6];


            System.String Keyword = null;
            if (Data[7] != null && Data[7].Length != 0)
                Keyword = Data[7];


            System.String Order = null;
            if (Data[8] != null && Data[8].Length != 0)
                Order = Data[8];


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

            iCore.HrT.iHrT_Employee_Activity_Details employee_Activity_Details = new iCore.HrT.iHrT_Employee_Activity_Details(Hallmark);
            System.Data.DataTable dataTable = new System.Data.DataTable();
            #region employee_Activity_Details
            try
            {
                #region iHrT_Employee_Activity_Details_Sp_Qry  
                dataTable =
                employee_Activity_Details.iHrT_Employee_Activity_Details_Sp_DT_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             EmployeeQID,
             actDate,
             SID,
             ShiftQID,
             ActivityQID,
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


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime" || dc.ColumnName == "Date")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName == "StartTime" || dc.ColumnName == "EndTime" ||
                               dc.ColumnName == "LateTime" || dc.ColumnName == "EarlyTime")
                    {
                        datastring = System.Convert.ToDateTime(data).ToShortTimeString();
                    }
                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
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
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "EmployeeQID": result = true; break;
                case "Date": result = true; break;
                case "SID": result = true; break;
                case "Off": result = true; break;
                case "Holiday": result = true; break;
                case "Type": result = true; break;
                case "ShiftQID": result = true; break;
                case "ShiftQID_Name": result = true; break;
                case "Flexible": result = true; break;
                case "HasActivites": result = true; break;
                case "ActivityQID": result = true; break;
                case "ActivityQID_Name": result = true; break;
                case "StartTime": result = true; break;
                case "In": result = true; break;
                case "EndTime": result = true; break;
                case "Out": result = true; break;
                case "Start": result = true; break;
                case "End": result = true; break;
                case "Late": result = true; break;
                case "Early": result = true; break;
                case "BeforeOvertime": result = true; break;
                case "AfterOvertime": result = true; break;
                case "Time": result = true; break;
                case "LateTime": result = true; break;
                case "EarlyTime": result = true; break;
                case "Absent": result = true; break;
                case "iAccountQID": result = true; break;
                //case "iEntry": result = true; break;
                //case "iEntryTime": result = true; break;
                //case "iEntrySystem": result = true; break;
                //case "iEntryDevice": result = true; break;
                //case "iModify": result = true; break;
                //case "iModifyTime": result = true; break;
                //case "iModifySystem": result = true; break;
                //case "iModifyDevice": result = true; break;

                default: result = false; break;
            }
            return result;
        }
    }
}
