using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using iCore.Encryption.String;

namespace DMC_System.iServices.Security
{
    /// <summary>
    /// Summary description for SignUp
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class SignUp : System.Web.Services.WebService
    {

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sign(string[] Data)
        {
            string Result = "";
            string Hallmark = Data[0];
            iCode.ValidateClient validateClient = new iCode.ValidateClient(Hallmark);

            string msg = "";

            if (!validateClient.IsValidated())
            {
                msg = "Unauthorized access, please check system admins.";
                Result = "{\"iClass\":\"Warning\" , \"iMessage\":\"" + msg + "\"}";
                return Result;
            }

            string username = "";
            Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            MembershipCreateStatus createStatus;
            try
            {
                Low low = new Low();
                //Hallmark = low.Decrypt(Data[0], Hallmark);
                string MachineName = low.Decrypt(Data[1], Hallmark);
                username = low.Decrypt(Data[2], Hallmark);
                string email = low.Decrypt(Data[3], Hallmark);
                string password = low.Decrypt(Data[4], Hallmark);

                createStatus = MembershipCreateStatus.Success;

                msg = Create(username, password, email, out createStatus);
            }
            catch (Exception e)
            {
                Result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return Result;
            }

            if (createStatus == MembershipCreateStatus.Success)
            {
                msg = msg.Replace("<username>", username.ToLower());
                Result = "{\"iClass\":\"Success\", \"iMessage\":\"" + msg + "\"}";
            }
            else
                Result = "{\"iClass\":\"Info\", \"iMessage\":\"" + msg + "\"}";

            return Result;
        }

        string Create(string UserName, string Password, out MembershipCreateStatus createStatus)
        {
            string Result = "";
            createStatus = MembershipCreateStatus.Success;

            try
            {
                MembershipUser user = Membership.CreateUser(UserName, Password);
                user.IsApproved = false;
                Membership.UpdateUser(user);
                Result = CreateStatusMessage(createStatus);
            }
            catch (MembershipCreateUserException e)
            {
                createStatus = e.StatusCode;
                Result = CreateStatusMessage(e.StatusCode);
            }

            return Result;
        }

        string Create(string UserName, string Password, string Email, out MembershipCreateStatus createStatus)
        {
            string Result = "";
            createStatus = MembershipCreateStatus.Success;

            try
            {
                MembershipUser user = Membership.CreateUser(UserName, Password, Email);
                user.IsApproved = false;
                Membership.UpdateUser(user);
                Result = CreateStatusMessage(createStatus);
            }
            catch (MembershipCreateUserException e)
            {
                createStatus = e.StatusCode;
                Result = CreateStatusMessage(e.StatusCode);
            }

            return Result;
        }

        string Create(string UserName, string Password, string Email, string Question, string Answer, out MembershipCreateStatus createStatus)
        {
            string Result = "";
            createStatus = MembershipCreateStatus.Success;

            try
            {
                MembershipUser user = Membership.CreateUser(UserName, Password, Email, Question, Answer, false, out createStatus);
                user.IsApproved = false;
                Result = CreateStatusMessage(createStatus);
            }
            catch(MembershipCreateUserException e)
            {
                Result = CreateStatusMessage(e.StatusCode);
            }
            return Result;
        }

        string CreateStatusMessage(MembershipCreateStatus createStatus)
        {
            string Result = "";
            switch (createStatus)
            {
                //This Case Occured whenver User Created Successfully in database  
                case MembershipCreateStatus.Success:
                    Result = "The user (<username>) account was successfully created, call system admin to approve registration.";
                    break;
                // This Case Occured whenver we send duplicate UserName  
                case MembershipCreateStatus.DuplicateUserName:
                    Result = "The user with the same UserName already exists!";
                    break;
                //This Case Occured whenver we give duplicate mail id  
                case MembershipCreateStatus.DuplicateEmail:
                    Result = "The user with the same email address already exists!";
                    break;
                //This Case Occured whenver we send invalid mail format  
                case MembershipCreateStatus.InvalidEmail:
                    Result = "The email address you provided is invalid.";
                    break;
                //This Case Occured whenver we send empty data or Invalid Data  
                case MembershipCreateStatus.InvalidAnswer:
                    Result = "The security answer was invalid.";
                    break;
                // This Case Occured whenver we supplied weak password  
                case MembershipCreateStatus.InvalidPassword:
                    Result = "The password you provided is invalid. It must be 7 characters long and have at least 1 special character.";
                    break;
                default:
                    Result = "There was an unknown error; the user account was NOT created.";
                    break;
            }
            return Result;
        }
    }
}